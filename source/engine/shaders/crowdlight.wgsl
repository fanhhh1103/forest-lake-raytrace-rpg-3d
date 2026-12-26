// Lights what moves. It covers few pixels, so each one can afford several rays per frame and needs no
// history: nothing trails behind a girl who runs.
// Expects rays.wgsl, radiance.wgsl, material.wgsl and crowd.wgsl.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(0) var albedoMap: texture_multisampled_2d<f32>;
@group(1) @binding(1) var normalMap: texture_multisampled_2d<f32>;
@group(1) @binding(2) var depthMap: texture_depth_multisampled_2d;
@group(1) @binding(3) var sunMap: texture_depth_2d;
@group(1) @binding(4) var colourOut: texture_storage_2d<rgba16float, write>; // covered share in alpha
@group(1) @binding(5) var heightOut: texture_storage_2d<r32float, write>;

override MIRRORED = false; // whether this is the image in the lake
const SAMPLES = 4;
const SUN_RAYS = 3; // and more where they disagree
const MORE_RAYS = 9;
const LAMP_RAYS = 2;

// The share of the sun that everything that moves leaves over at a point. The edge of a shadow widens
// with the distance to what casts it, so a first look around finds out how far away that is.
fn ownShadow(p: vec3f, turn: f32) -> f32 {
  let place = sunPlace(p);
  if (any(abs(place.xy) > vec2f(0.99))) { return 1.0; }
  let size = f32(textureDimensions(sunMap).x);
  let texels = size / (2.0 * view.crowd.w); // per metre
  let at = (place.xy * vec2f(0.5, -0.5) + 0.5) * size;
  let sharp = 1.6 / texels;
  let reach = max(sharp, 0.6 * view.sunRadius);
  var gap = 0.0;
  var blockers = 0.0;
  for (var i = 0; i < 8; i++) {
    let offset = onDisc(i, 8, turn) * reach;
    let depth = textureLoad(sunMap, vec2i(at + offset * texels), 0);
    if (sunPasses(depth, place.z + length(offset)) > 0.0) { continue; }
    gap += (0.5 - depth) * SUN_RANGE * view.crowd.w - place.z;
    blockers += 1.0;
  }
  let blur = clamp(view.sunRadius * gap / max(blockers, 1.0), sharp, reach);
  var lit = 0.0;
  for (var i = 0; i < 10; i++) {
    let offset = onDisc(i, 10, turn) * blur;
    lit += sunPasses(textureLoad(sunMap, vec2i(at + offset * texels), 0), place.z + length(offset));
  }
  return lit / 10.0;
}

// Point `i` of `count`, spread evenly over a disc of radius one.
fn onDisc(i: i32, count: i32, turn: f32) -> vec2f {
  let angle = turn + f32(i) * 2.3999632;
  return vec2f(cos(angle), sin(angle)) * sqrt((f32(i) + 0.5) / f32(count));
}

// All eight cache cells around a point, blended. There is no second frame to average over.
fn lightAround(p: vec3f) -> CacheCell {
  let place = p / CACHE_CELL - 0.5;
  let base = floor(place);
  let f = place - base;
  var sum = CacheCell();
  var total = 0.0;
  for (var i = 0; i < 8; i++) {
    let corner = vec3i(i & 1, (i >> 1) & 1, i >> 2);
    let near = mix(1.0 - f, f, vec3f(corner));
    let cell = cacheCell(vec3i(base) + corner);
    if (cell.place == 0u) { continue; }
    let weight = near.x * near.y * near.z;
    sum.mean += cell.mean * weight;
    sum.red += cell.red * weight;
    sum.green += cell.green * weight;
    sum.blue += cell.blue * weight;
    total += weight;
  }
  let scale = 1.0 / max(total, 1e-3);
  return CacheCell(sum.mean * scale, 0.0, sum.red * scale, 1u, sum.green * scale, 0.0, sum.blue * scale, 0.0);
}

fn heightAt(texel: vec2i) -> f32 { return fromDepth(textureLoad(depthMap, clamp(texel, vec2i(0), vec2i(textureDimensions(depthMap)) - 1), 0)); }

// Folds and the hollows between limbs see less of the sky.
fn openness(texel: vec2i, height: f32, scale: f32, turn: f32) -> f32 {
  let reach = min(0.16 * scale, 60.0);
  var closed = 0.0;
  for (var i = 0; i < 10; i++) {
    let offset = onDisc(i, 10, turn);
    let rise = heightAt(texel + vec2i(offset * reach)) - height;
    let metres = length(offset) * 0.16;
    closed += clamp(rise / metres, 0.0, 1.0) * smoothstep(0.45, 0.1, rise);
  }
  return 1.0 - 0.75 * closed / 10.0;
}

// Wool picks up a broad grazing sheen from the ends of its fibres, and no highlight at all.
fn reflection(albedo: vec4f, kind: u32, normal: vec3f, direction: vec3f) -> vec3f {
  let cosine = dot(normal, direction);
  if (kind == CLOTH) {
    let edge = 1.0 - clamp(dot(normal, toEyeHere), 0.0, 1.0);
    let fibres = sqrt(albedo.rgb) * (0.48 * edge * edge);
    // Fins and thin cloth let a little light through.
    let through = select(0.0, 0.3, albedo.a < 0.82 && albedo.a > 0.78) * max(-cosine, 0.0);
    return (albedo.rgb + fibres) * max(cosine, 0.0) / PI + albedo.rgb * through / PI;
  }
  if (kind == METAL) {
    let sheen = specular(normal, direction, albedo.a);
    return albedo.rgb * (sheen * 16.0 + 0.3 * max(cosine, 0.0) / PI);
  }
  return reflected(albedo.rgb, albedo.a, normal, direction);
}

fn around(light: CacheCell, direction: vec3f, bend: f32) -> vec3f {
  return light.mean + bend * vec3f(dot(light.red, direction), dot(light.green, direction), dot(light.blue, direction));
}

// The strongest lamps get rays of their own, so nothing flickers. The rest shines unhindered but dimmed.
fn lampLight(p: vec3f, albedo: vec4f, kind: u32, normal: vec3f) -> vec3f {
  var best = vec2u(0xffffu);
  var power = vec2f(0.0);
  var rest = vec3f(0.0);
  for (var i = 0u; i < u32(view.lampCount); i++) {
    let lamp = view.lamps[2u * i];
    let radius = abs(view.lamps[2u * i + 1u].x);
    let tint = 1.0 + view.lamps[2u * i + 1u].yzw;
    let offset = lamp.xyz - p;
    let d2 = max(dot(offset, offset), radius * radius);
    let light = lamp.w / d2;
    if (light < 2e-4) { continue; }
    rest += reflection(albedo, kind, normal, offset * inverseSqrt(d2)) * tint * light;
    let gain = light * (0.1 + max(0.0, dot(normal, offset) * inverseSqrt(d2)));
    if (gain > power.x) { power = vec2f(gain, power.x); best = vec2u(i, best.x); }
    else if (gain > power.y) { power.y = gain; best.y = i; }
  }
  var direct = vec3f(0.0);
  for (var k = 0; k < 2; k++) {
    if (best[k] == 0xffffu) { continue; }
    let lamp = view.lamps[2u * best[k]];
    let radius = abs(view.lamps[2u * best[k] + 1u].x);
    let tint = 1.0 + view.lamps[2u * best[k] + 1u].yzw;
    let middle = lamp.xyz - p;
    let d2 = max(dot(middle, middle), radius * radius);
    rest -= reflection(albedo, kind, normal, middle * inverseSqrt(d2)) * tint * lamp.w / d2;
    for (var i = 0; i < LAMP_RAYS; i++) {
      let offset = middle + sphereDirection(random2()) * radius * 0.8;
      let distance = length(offset);
      let direction = offset / distance;
      let free = visibility(p, direction, max(0.0, min(distance, length(middle) - radius)));
      direct += reflection(albedo, kind, normal, direction) * tint * lamp.w / max(distance * distance, 0.04) * free / f32(LAMP_RAYS);
    }
  }
  return (direct + max(rest, vec3f(0.0)) * 0.6) * view.lampColour;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(albedoMap);
  if (any(id.xy >= size)) { return; }
  let texel = vec2i(id.xy);
  var albedo = vec4f(0.0);
  var normal = vec3f(0.0);
  var kind = 0u;
  var height = 0.0;
  var covered = 0.0;
  for (var i = 0; i < SAMPLES; i++) {
    let depth = textureLoad(depthMap, texel, i);
    if (depth >= 1.0) { continue; }
    let colour = textureLoad(albedoMap, texel, i);
    let surface = textureLoad(normalMap, texel, i);
    normal += surface.xyz * 2.0 - 1.0;
    kind = max(kind, u32(round(surface.a * 3.0)));
    albedo += vec4f(colour.rgb * colour.rgb, colour.a);
    height += fromDepth(depth);
    covered += 1.0;
  }
  if (covered == 0.0) {
    textureStore(colourOut, texel, vec4f(0.0));
    textureStore(heightOut, texel, vec4f(-1e4));
    return;
  }
  albedo /= covered;
  height /= covered;
  let share = covered / f32(SAMPLES);
  textureStore(heightOut, texel, vec4f(height));
  if (kind == GLOWING) {
    textureStore(colourOut, texel, vec4f(albedo.rgb * albedo.a * 12.0 * share, share));
    return;
  }

  let scale = view.size.x / f32(size.x);
  let ray = rayThrough((vec2f(id.xy) + 0.5) * scale);
  var p = view.eye - ray * height;
  var eye = view.eye;
  if (MIRRORED) {
    p.y = 2.0 * view.lake.x - p.y;
    eye.y = 2.0 * view.lake.x - eye.y;
  }
  toEyeHere = normalize(eye - p);
  normal = normalize(normal + toEyeHere * 1e-3);
  p += normal * 0.015;

  // The pattern of random numbers never changes, so shadows do not flicker.
  seed = scramble(id.x + scramble(id.y + 1u));
  let turn = random() * 6.2831853;
  let light = lightAround(p);
  var open = 1.0;
  if (!MIRRORED) { open = openness(texel, height, pixelsPerMetreAt(height) / scale, turn); }
  var sum = albedo.rgb * max(around(light, normal, 1.6), light.mean * 0.15) * open;
  if (kind == METAL) {
    // Polished metal shows what lies around it.
    let mirror = reflect(-toEyeHere, normal);
    let seen = max(mix(around(light, mirror, 2.6), sky(mirror), select(0.0, 0.5, mirror.y > 0.0)), light.mean * 0.2);
    sum = albedo.rgb * seen * mix(1.0, open, 0.5) * 1.5;
  } else if (kind == PLAIN && albedo.a < 0.5) {
    let mirror = reflect(-toEyeHere, normal);
    let grazing = 0.04 + 0.5 * pow(1.0 - max(dot(toEyeHere, normal), 0.0), 5.0);
    sum += mix(light.mean, sky(mirror), select(0.0, 0.7, mirror.y > 0.0)) * grazing * open;
  }
  sum += albedo.rgb * fireLight(p, normal) * open;

  if (view.sunColour.b > 0.0 && dot(normal, view.sunDirection) > select(0.0, -1.0, kind == CLOTH && albedo.a < 0.82)) {
    var lit = ownShadow(p, turn);
    if (lit > 0.0) {
      var through = 0.0;
      var rays = select(SUN_RAYS, 1, MIRRORED);
      let frame = basisAround(view.sunDirection);
      for (var i = 0; i < rays; i++) {
        let start = p + frame * vec3f(onDisc(i, rays, turn) * 0.05, 0.0);
        through += visibility(start, sunSample(random2()), FAR);
        if (i == SUN_RAYS - 1 && rays == SUN_RAYS && through > 0.0 && through < f32(SUN_RAYS)) { rays += MORE_RAYS; }
      }
      lit *= through / f32(rays);
    }
    sum += reflection(albedo, kind, normal, view.sunDirection) * view.sunColour * lit;
  }
  if (view.lampCount > 0.0) { sum += lampLight(p, albedo, kind, normal); }
  textureStore(colourOut, texel, vec4f(sum * share, share));
}
