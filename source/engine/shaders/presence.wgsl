// Lays what moves over the finished world, with the shadows it casts on it.
// Expects present.wgsl, ripples.wgsl and crowd.wgsl.

@group(0) @binding(11) var crowdColour: texture_2d<f32>; // covered share in alpha
@group(0) @binding(12) var crowdHeight: texture_2d<f32>;
@group(0) @binding(13) var crowdSun: texture_depth_2d;
@group(0) @binding(14) var mirrorColour: texture_2d<f32>; // the same things as the calm lake shows them, at half size
@group(0) @binding(15) var mirrorHeight: texture_2d<f32>;
@group(0) @binding(21) var depthBuffer: texture_depth_2d;

const MOST_SUN = 0.86; // of the light on a surface, some always comes from the sky
const BODY = 0.42; // metres, how far a standing body darkens the ground around it

// Whether anything that moves is near this pixel.
fn onStage(pixel: vec2i) -> bool {
  let p = vec2f(pixel);
  return all(p >= view.stage.xy) && all(p <= view.stage.zw);
}

// The share of sunlight that everything that moves leaves over at a point of the world.
fn sunPastCrowd(p: vec3f) -> f32 {
  let place = sunPlace(p);
  if (any(abs(place.xy) > vec2f(0.985))) { return 1.0; }
  let size = f32(textureDimensions(crowdSun).x);
  let at = (place.xy * vec2f(0.5, -0.5) + 0.5) * size;
  let texels = size / (2.0 * view.crowd.w);
  // The sun is a disc, so shadows soften with the distance to what casts them.
  var gap = 0.0;
  var blockers = 0.0;
  let look = max(1.5, 1.6 * view.sunRadius * texels);
  for (var k = 0; k < 5; k++) {
    let angle = f32(k) * 1.2566;
    let offset = select(vec2f(cos(angle), sin(angle)) * look, vec2f(0.0), k == 4);
    let depth = textureLoad(crowdSun, vec2i(at + offset), 0);
    if (sunPasses(depth, place.z) > 0.0) { continue; }
    gap += (0.5 - depth) * SUN_RANGE * view.crowd.w - place.z;
    blockers += 1.0;
  }
  let blur = clamp(view.sunRadius * gap / max(blockers, 1.0) * texels, 1.1, 24.0);
  var free = 0.0;
  for (var k = 0; k < 8; k++) {
    let angle = f32(k) * 2.3999632;
    let texel = vec2i(at + vec2f(cos(angle), sin(angle)) * sqrt((f32(k) + 0.5) / 8.0) * blur);
    free += sunPasses(textureLoad(crowdSun, texel, 0), place.z);
  }
  return free / 8.0;
}

// The share of sky that everyone leaves over near their feet.
fn skyPastCrowd(p: vec3f) -> f32 {
  var open = 1.0;
  for (var i = 0; i < 8; i++) {
    let foot = view.feet[i];
    if (foot.w <= 0.0) { continue; }
    let offset = p - foot.xyz;
    let away = length(offset.xz) / BODY;
    let below = clamp(1.0 - abs(offset.y) / 0.7, 0.0, 1.0);
    open *= 1.0 - foot.w * below * exp(-away * away);
  }
  return open;
}

fn shadeWorld(pixel: vec2i, p: vec3f, colour: vec3f) -> vec3f {
  let normal = textureLoad(normalBuffer, pixel, 0).xyz;
  let facing = dot(normal, view.sunDirection);
  let direct = textureLoad(carried, pixel, 0).x * luminance(view.sunColour) * max(facing, -0.5 * facing) / PI;
  let sunShare = clamp(direct / max(luminance(textureLoad(irradiance, pixel, 0).rgb), 1e-4), 0.0, MOST_SUN);
  var past = 1.0;
  if (sunShare > 0.02) { past = sunPastCrowd(p); }
  return colour * ((1.0 - sunShare) * skyPastCrowd(p) + sunShare * past);
}

// How much of the world around a pixel stands in front of a height. Single leaves come out soft.
fn inFront(pixel: vec2i, height: f32) -> f32 {
  let room = 0.04 + 0.0012 * abs(height);
  var count = 0.0;
  for (var i = 0; i < 9; i++) {
    let q = clamp(pixel + vec2i(i % 3, i / 3) - 1, vec2i(0), vec2i(view.size) - 1);
    count += select(0.0, 1.0, fromDepth(textureLoad(depthBuffer, q, 0)) > height + room);
  }
  return count / 9.0;
}

const RING_WIDTH = 0.034; // metres, half of it
const RING_COLOUR = vec3f(5.2, 4.3, 2.7); // as bright as the exposure makes it

// The place to which the hero walks: a thin ring on the ground.
fn withMarker(pixel: vec2i, p: vec3f, world: vec3f) -> vec3f {
  let ring = view.marker;
  if (ring.w <= 0.0) { return world; }
  let away = distance(p.xz, ring.xy);
  if (away > ring.z + 0.3) { return world; }
  let pixelWidth = 1.2 / pixelsPerMetreAt(heightOf(p));
  let line = smoothstep(RING_WIDTH + pixelWidth, RING_WIDTH, abs(away - ring.z));
  let shade = smoothstep(RING_WIDTH * 3.5 + pixelWidth, RING_WIDTH, abs(away - ring.z));
  return mix(world * (1.0 - 0.5 * shade * ring.w), RING_COLOUR / view.exposure, line * ring.w * 0.9);
}

fn withCrowd(pixel: vec2i, world: vec3f) -> vec3f {
  var colour = world;
  if (view.fireCount > 0.0) { colour = withFlames(pixel, colour, fromDepth(textureLoad(depthBuffer, pixel, 0))); }
  if (!onStage(pixel)) { return colour; }
  let seen = textureLoad(crowdColour, pixel, 0);
  if (seen.a == 0.0) { return colour; }
  let height = textureLoad(crowdHeight, pixel, 0).x;
  var free = 1.0 - inFront(pixel, height);
  if (view.water != WATER_NONE) {
    // What is under water was drawn with it.
    let p = view.eye - rayThrough(vec2f(pixel) + 0.5) * height;
    if (p.y < waterLevel(p.xz) + 0.3 && groundHeight(p.xz) < waterLevel(p.xz)) {
      scale = pixelsPerMetreAt(height);
      free *= smoothstep(-0.008, 0.008, p.y - surfaceOf(p.xz));
    }
  }
  var surface = seen.rgb / seen.a;
  if (view.fireCount > 0.0) { surface = withFlames(pixel, surface, height); }
  return mix(colour, surface, seen.a * free);
}
