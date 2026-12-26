// Follows the water: what lies under it and what it mirrors.
//
// Every pixel sends its own mirror ray. The mirror image is a second world below the water, so when the
// camera moves it is looked up where that second world was before. It sharpens over frames like all other
// light, and ripples.wgsl bends it afterwards.

@group(0) @binding(9) var<storage, read> cache: array<CacheCell>;

@group(1) @binding(3) var lightBefore: texture_2d<f32>;
@group(1) @binding(4) var lightNow: texture_2d<f32>;
@group(1) @binding(5) var bedBefore: texture_2d<f32>;
@group(1) @binding(6) var mirrorBefore: texture_2d<f32>;
@group(1) @binding(7) var waterBefore: texture_2d<f32>;
@group(1) @binding(8) var bedOut: texture_storage_2d<rgba16float, write>; // light from under water, share of samples under water
@group(1) @binding(9) var mirrorOut: texture_storage_2d<rgba16float, write>; // mirrored light, share of mirror rays that hit
@group(1) @binding(10) var waterOut: texture_storage_2d<rgba16float, write>; // mean hit distance, mean depth, mirror rays
@group(1) @binding(11) var shapeBefore: texture_2d<f32>;

const MIRROR_SAMPLES = 256.0;
const MOVING_SAMPLES = 20.0; // the most a mirror image may lean on while the camera moves
const MIRROR_NEAR = 1.2; // metres covered by screen-space rays, which catch the grass on the bank
const SAME_PLACE = 0.2; // metres between a hit and a visible surface that still count as one
const SOFTENING = 0.05; // metres, about one voxel of the town. Jitter this wide smooths the voxels
const BRIGHTEST = 12.0;
const OPEN_SKY = 400.0; // metres to what a ray sees that hits nothing

struct Reflection { light: vec3f, distance: f32 } // the distance is negative for open sky

// Where the screen already shows the hit, its finished light is sharper than any new estimate.
fn mirrored(pixel: vec2i, origin: vec3f, direction: vec3f) -> Reflection {
  let near = nearHit(pixel, origin, direction, MIRROR_NEAR);
  if (near.x >= 0) {
    let seen = worldPosition(vec2f(near) + 0.5, textureLoad(depthBuffer, near, 0));
    return Reflection(textureLoad(lightNow, near, 0).rgb, distance(seen, origin));
  }
  let jitter = (vec3f(random(), 0.5, random()) - 0.5) * SOFTENING;
  let hit = traceRay(origin + jitter, direction, FAR, false);
  if (hit.distance < 0.0) { return Reflection(vec3f(0.0), -1.0); }
  let p = origin + direction * hit.distance;
  let matter = matterAt(hit, p);
  let glow = glowOf(hit, matter.albedo);
  if (any(glow > vec3f(0.0))) { return Reflection(glow, hit.distance); }
  let height = heightOf(p);
  if (height < -view.near) {
    let shown = vec2i(floor(screenPosition(p) + view.jitter));
    if (onScreen(shown)) {
      let gap = fromDepth(textureLoad(depthBuffer, shown, 0)) - height;
      if (abs(gap) < SAME_PLACE) { return Reflection(textureLoad(lightNow, shown, 0).rgb, hit.distance); }
    }
  }
  return Reflection(shade(matter, p), hit.distance);
}

struct Known { mirror: vec4f, water: vec4f }

// The mirror image of a point is fixed in the world below the water, whatever the camera does.
fn knownMirror(pixel: vec2i, image: vec3f, fallback: vec2i) -> Known {
  if (view.moved == 0.0) { return Known(textureLoad(mirrorBefore, pixel, 0), textureLoad(waterBefore, pixel, 0)); }
  let place = previousPoint(image).xy;
  let corner = floor(place - 0.5);
  let f = place - 0.5 - corner;
  var sum = Known();
  var total = 0.0;
  for (var i = 0; i < 4; i++) {
    let step = vec2i(i & 1, i >> 1);
    let q = vec2i(corner) + step;
    if (!onScreen(q)) { continue; }
    let water = textureLoad(waterBefore, q, 0);
    if (water.z < 0.5) { continue; }
    let side = mix(1.0 - f, f, vec2f(step));
    let weight = side.x * side.y + 1e-4;
    sum.mirror += textureLoad(mirrorBefore, q, 0) * weight;
    sum.water += water * weight;
    total += weight;
  }
  if (total < 0.02) {
    if (fallback.x < 0) { return Known(); }
    return Known(textureLoad(mirrorBefore, fallback, 0), textureLoad(waterBefore, fallback, 0) * vec4f(1.0, 1.0, 0.2, 1.0));
  }
  return Known(sum.mirror / total, sum.water / total);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let pixel = vec2i(id.xy);
  if (!onScreen(pixel)) { return; }
  let height = textureLoad(normalBuffer, pixel, 0).a;
  let source = sourceOf(pixel, height, textureLoad(albedoBuffer, pixel, 0).a > 0.5);
  var before = vec4f(0.0);
  var bed = vec4f(0.0);
  if (source.x >= 0) {
    before = textureLoad(lightBefore, source, 0);
    if (view.water == WATER_FOLLOWED) { bed = textureLoad(bedBefore, source, 0); }
  }
  if (isFinished(before.a)) {
    textureStore(bedOut, pixel, bed);
    textureStore(mirrorOut, pixel, textureLoad(mirrorBefore, source, 0));
    textureStore(waterOut, pixel, textureLoad(waterBefore, source, 0));
    return;
  }

  let now = textureLoad(lightNow, pixel, 0);
  var depth = -1.0;
  var surface = Surface();
  if (textureLoad(depthBuffer, pixel, 0) < 1.0) {
    surface = loadSurface(pixel);
    depth = waterLevel(surface.position.xz) - surface.position.y;
  }
  var mirror = vec4f(0.0);
  var water = vec4f(0.0);
  if (depth > 0.0 && now.a > 0.0) {
    // The light pass only keeps a mean. Undoing its last step gives back this frame's sample.
    let sample = max(before.rgb + (now.rgb - before.rgb) * now.a, vec3f(0.0));
    bed = mix(bed, vec4f(select(now.rgb, sample, view.moved == 0.0), 1.0), 1.0 / now.a);

    seed = scramble(pixelHash(pixel) ^ scramble(u32(view.frame) + 0x9e3779b9u));
    let away = eyeward(surface.position);
    // Where the view ray came in. The bed was rasterised where it is, so the ray is straight.
    let spot = surface.position + away * (depth / max(away.y, 0.02));
    let direction = reflect(-away, vec3f(0.0, 1.0, 0.0));
    let toSpot = distance(view.eye, spot);
    let guess = select(vec4f(0.0), textureLoad(waterBefore, max(source, vec2i(0)), 0), source.x >= 0 && view.water == WATER_FOLLOWED);
    // While the camera moves, half of the tiles rest and carry their image along.
    let tile = scramble(id.x / 8u + scramble(id.y / 8u));
    let rests = view.moved > 0.0 && guess.z >= 8.0 && (tile + u32(view.frame)) % 2u == 0u;
    var found = Reflection(vec3f(0.0), -1.0);
    var reach = select(OPEN_SKY, guess.x, guess.x > 0.0);
    if (!rests) {
      found = mirrored(pixel, spot, direction);
      reach = select(OPEN_SKY, found.distance, found.distance >= 0.0);
    }
    if (view.water == WATER_FOLLOWED) {
      let old = knownMirror(pixel, spot - away * reach, source);
      mirror = old.mirror;
      water = old.water;
    }
    if (rests) {
      water = vec4f(water.x, depth, max(water.z, 1.0), 0.0);
    } else {
      let count = min(water.z, select(MIRROR_SAMPLES - 1.0, MOVING_SAMPLES, view.moved > 0.0)) + 1.0;
      if (found.distance >= 0.0) {
        // The shape of the mirror image outlives a change of light. Its colours do not.
        let hits = round((count - 1.0) * mirror.a);
        let colours = mirror.rgb / max(mirror.a, 1e-4);
        let fresh = mix(colours, min(found.light, vec3f(BRIGHTEST)), 1.0 / (min(hits, view.historyLimit) + 1.0));
        mirror.a = mix(mirror.a, 1.0, 1.0 / count);
        mirror = vec4f(fresh * mirror.a, mirror.a);
        water.x = mix(water.x, found.distance, 1.0 / (hits + 1.0));
      } else {
        mirror *= 1.0 - 1.0 / count;
      }
      water = vec4f(water.x, mix(water.y, depth, 1.0 / count), count, 0.0);
    }
  } else {
    bed *= 1.0 - 1.0 / max(now.a, 1.0);
    // The shore: this pixel saw water in other frames and will again.
    if (view.moved == 0.0 && view.water == WATER_FOLLOWED) {
      mirror = textureLoad(mirrorBefore, pixel, 0);
      water = textureLoad(waterBefore, pixel, 0);
    }
  }
  textureStore(bedOut, pixel, fairHalf(bed));
  textureStore(mirrorOut, pixel, fairHalf(mirror));
  textureStore(waterOut, pixel, fairHalf(water));
}
