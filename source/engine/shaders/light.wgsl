// Gathers the light of every pixel: the traced sun, one bounce ray and, near lamps, one lamp ray.
// Rays are skipped for whole 8x8 tiles: a GPU only saves time when neighbours skip together.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(3) var sunlight: texture_2d<f32>; // from the bridge and the sun pass
@group(1) @binding(4) var previousLight: texture_2d<f32>;
@group(1) @binding(5) var previousAlbedo: texture_2d<f32>;
@group(1) @binding(6) var lightOut: texture_storage_2d<rgba32float, write>; // mean radiance, sample count
@group(1) @binding(7) var albedoOut: texture_storage_2d<rgba16float, write>; // mean albedo
@group(1) @binding(8) var irradianceOut: texture_storage_2d<rgba16float, write>; // input of the filter
@group(1) @binding(9) var previousCarried: texture_2d<f32>;
@group(1) @binding(10) var carriedOut: texture_storage_2d<rgba16float, write>; // mean sun visibility, mean bounce light
@group(1) @binding(11) var shapeBefore: texture_2d<f32>;

const AWAY = -2.0; // Keep in step with bridge.wgsl
const ESTABLISHED = 8.0; // samples before rays may be skipped

const BOUNCE_REACH = 8.0; // metres traced before the cache takes over
const BRIGHTEST = 12.0; // clamps rare samples that would show up as sparkles
const LEAF_TRANSMISSION = 0.5;
const LEAF_ROUGHNESS = 0.5;
const LEAF_SHEEN = 0.35; // The cards of this engine evened out the slant of single leaves. Real ones glitter more

const BARK_ROUGHNESS = 0.8;

// Thin leaves glow with light from behind. Bark and ground only reflect.
fn scatter(s: Surface, l: vec3f) -> vec3f {
  let facing = dot(s.normal, l);
  if (facing < 0.0) {
    if (!s.leaf) { return vec3f(0.0); }
    return s.albedo * vec3f(1.1, 1.0, 0.5) * LEAF_TRANSMISSION * -facing / PI;
  }
  if (s.leaf) { return s.albedo * facing / PI + LEAF_SHEEN * specular(s.normal, l, LEAF_ROUGHNESS); }
  return reflected(s.albedo, BARK_ROUGHNESS, s.normal, l);
}

// Light reaching the surface from everywhere but the sun and lantern, before its albedo.
fn bounceLight(s: Surface, pixel: vec2i, xi: vec2f) -> vec3f {
  var n = s.normal;
  var gain = 1.0;
  if (s.leaf) {
    gain += LEAF_TRANSMISSION;
    if (random() * gain < LEAF_TRANSMISSION) { n = -n; }
  }
  let direction = cosineDirection(n, xi);
  let near = nearHit(pixel, s.position, direction, NEAR_REACH);
  if (near.x < 0) { return gain * incoming(s.position, direction, BOUNCE_REACH); }
  let other = loadSurface(near);
  let normal = select(other.normal, vec3f(0.0), other.leaf);
  return gain * shade(Matter(other.albedo, normal), other.position);
}

struct Known { light: vec4f, albedo: vec4f, carried: vec4f }

// What the last traced frame knew about this surface. While the camera moves, the four pixels around its
// former place are blended, but only those that showed the same surface.
fn known(pixel: vec2i, height: f32, leaf: bool) -> Known {
  if (view.moved == 0.0) {
    return Known(textureLoad(previousLight, pixel, 0), textureLoad(previousAlbedo, pixel, 0), textureLoad(previousCarried, pixel, 0));
  }
  var sum = Known();
  let place = previousPlace(pixel, height);
  if (place.z > -view.near) { return sum; }
  let corner = floor(place.xy - 0.5);
  let f = place.xy - 0.5 - corner;
  var total = 0.0;
  for (var i = 0; i < 4; i++) {
    let step = vec2i(i & 1, i >> 1);
    let q = vec2i(corner) + step;
    if (!onScreen(q) || !sameSurface(place.z, textureLoad(shapeBefore, q, 0).a, leaf)) { continue; }
    let side = mix(1.0 - f, f, vec2f(step));
    let weight = side.x * side.y + 1e-4;
    sum.light += textureLoad(previousLight, q, 0) * weight;
    sum.albedo += textureLoad(previousAlbedo, q, 0) * weight;
    sum.carried += textureLoad(previousCarried, q, 0) * weight;
    total += weight;
  }
  if (total < 0.02) { return Known(); }
  return Known(sum.light / total, sum.albedo / total, sum.carried / total);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let pixel = vec2i(id.xy);
  if (!onScreen(pixel)) { return; }
  let mark = textureLoad(albedoBuffer, pixel, 0).a;
  let open = textureLoad(depthBuffer, pixel, 0) >= 1.0;
  let level = select(textureLoad(normalBuffer, pixel, 0).a, -HORIZON, open);
  let old = known(pixel, level, mark > 0.5);
  let history = old.light;
  var albedo = old.albedo;
  var carried = old.carried;
  if (isFinished(history.a)) {
    textureStore(lightOut, pixel, history);
    textureStore(albedoOut, pixel, albedo);
    textureStore(irradianceOut, pixel, vec4f(history.rgb / max(albedo.rgb, vec3f(0.01)), history.a));
    textureStore(carriedOut, pixel, carried);
    return;
  }

  let hash = pixelHash(pixel);
  let frame = u32(view.frame);
  seed = scramble(hash ^ scramble(frame));
  let past = min(history.a, view.historyLimit);
  let count = past + 1.0;
  if (open) {
    // The sky takes part in the average, so that twigs against it get clean edges.
    let light = mix(history.rgb, sky(normalize(rayThrough(vec2f(pixel) + 0.5 - view.jitter))), 1.0 / count);
    albedo = mix(albedo, vec4f(1.0, 1.0, 1.0, 0.0), 1.0 / count);
    textureStore(lightOut, pixel, vec4f(light, count));
    textureStore(albedoOut, pixel, fairHalf(albedo));
    textureStore(irradianceOut, pixel, vec4f(light / max(albedo.rgb, vec3f(0.01)), count));
    textureStore(carriedOut, pixel, vec4f(0.0));
    return;
  }

  let surface = loadSurface(pixel);
  toEyeHere = eyeward(surface.position);
  let established = past >= ESTABLISHED;
  let tile = scramble(id.x / 8u + scramble(id.y / 8u));

  // Bounce light. On skipped frames the carried mean stands in for a fresh ray.
  let interval = select(2u, 3u, view.moved > 0.0);
  var bounce = carried.yzw;
  if (!established || (tile + frame) % interval == 0u) {
    bounce = min(bounceLight(surface, pixel, sequence(hash, 1u, frame / interval)), vec3f(BRIGHTEST));
    let samples = select(past, past / f32(interval), established);
    carried = vec4f(carried.x, mix(carried.yzw, bounce, 1.0 / (samples + 1.0)));
  }
  var light = surface.albedo * bounce;

  // Sunlight. Pixels without a fresh ray use the visibility they carry.
  let traced = textureLoad(sunlight, pixel, 0).xy;
  if (traced.x != AWAY) {
    var reached = carried.x;
    if (traced.x >= 0.0) {
      reached = traced.x;
      carried.x = mix(carried.x, reached, 1.0 / (past / traced.y + 1.0));
    }
    light += scatter(surface, sunTarget(hash)) * view.sunColour * reached;
  }

  // One lamp out of all, picked by how much it can add. Faint light gets fewer rays that count for more,
  // so the average stays exact.
  // A lantern's own paper glows by itself, the flame inside would only bleach it.
  let paper = abs(mark - FEAST_LAMP) < 0.003 || abs(mark - LAMP) < 0.003;
  if (view.lampCount > 0.0 && !paper) {
    let lamp = pickLamp(surface.position, select(surface.normal, vec3f(0.0), surface.leaf));
    let odds = lampOdds(lamp);
    if (fract(f32(tile % 1024u) / 1024.0 + f32(frame % 1024u) * 0.6180339887) < odds) {
      let reached = reaches(surface, pixel, lamp.direction, lamp.distance);
      light += min(scatter(surface, lamp.direction) * lamp.irradiance * reached, vec3f(BRIGHTEST * 2.0)) / odds;
    }
  }

  // What the eye sees of a burning lantern follows the exposure, or its red paper would bleach at night. It is
  // hottest where one looks straight at the flame. The lake still mirrors its full power, see radiance.wgsl.
  if (abs(mark - FEAST_LAMP) < 0.003) {
    let facing = abs(dot(surface.normal, normalize(view.eye - surface.position)));
    light += mix(vec3f(2.3, 0.16, 0.02), vec3f(4.6, 0.95, 0.13), facing * facing) * view.feast / view.exposure;
  }
  if (abs(mark - LAMP) < 0.003) { light += surface.albedo * min(2.8 * view.glow, 5.2 / view.exposure); }
  light = mix(history.rgb, light, 1.0 / count);
  // Accumulate coverage alongside colour so tiny leaf edges don't flicker with the jitter.
  let leaf = select(0.0, 1.0, mark > 0.9);
  albedo = mix(albedo, vec4f(surface.albedo, leaf), 1.0 / count);
  textureStore(lightOut, pixel, vec4f(light, count));
  textureStore(albedoOut, pixel, fairHalf(albedo));
  textureStore(irradianceOut, pixel, vec4f(light / max(albedo.rgb, vec3f(0.01)), count));
  textureStore(carriedOut, pixel, fairHalf(carried));
}
