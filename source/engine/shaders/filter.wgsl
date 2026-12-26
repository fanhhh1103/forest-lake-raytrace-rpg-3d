// One pass of an edge-aware blur over irradiance. It fades out as real samples arrive.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var irradianceIn: texture_2d<f32>;
@group(0) @binding(2) var normalBuffer: texture_2d<f32>; // height in alpha
@group(0) @binding(3) var irradianceOut: texture_storage_2d<rgba16float, write>;

override SPACING: i32 = 1;
const ENOUGH_SAMPLES = 96.0;

// Phones process two rows together. The rows are one tap apart, so they
// share four of their five input rows at every spacing.
override PAIRED: bool = false;

struct Centre {
  point: vec3f, reach: f32,
  shape: vec4f,
  brightness: f32,
  tolerance: f32,
}

fn centreAt(pixel: vec2i, light: vec4f) -> Centre {
  let brightness = luminance(light.rgb);
  let tolerance = 4.0 / sqrt(light.a + 1.0) * (brightness + 0.3);
  let shape = textureLoad(normalBuffer, pixel, 0);
  let level = select(shape.w, -1e4, shape.w == 0.0); // zero means open sky
  let reach = 0.05 + 1.2 * f32(SPACING) / pixelsPerMetreAt(level);
  return Centre(placeAt(vec2f(pixel) + 0.5, level), reach, shape, brightness, tolerance);
}

fn kernel(offset: i32) -> f32 {
  return select(select(0.0625, 0.25, abs(offset) == 1), 0.375, offset == 0);
}

// Accumulate the weighted colour and its weight in the same order for both rows.
fn tap(centre: Centre, place: vec2i, shape: vec4f, light: vec4f, brightness: f32, spatial: f32) -> vec4f {
  // Taps count as far as they lie in the plane of the middle. Foliage has no plane, so what is just as
  // far away counts there as well.
  let level = select(shape.w, -1e4, shape.w == 0.0);
  let offset = placeAt(vec2f(place) + 0.5, level) - centre.point;
  let gap = min(abs(dot(centre.shape.xyz, offset)), abs(shape.w - centre.shape.w) * 0.6);
  let facing = max(0.0, dot(centre.shape.xyz, shape.xyz));
  let facing2 = facing * facing;
  let facing4 = facing2 * facing2;
  let apart = gap / centre.reach + abs(centre.brightness - brightness) / centre.tolerance;
  let trust = min(light.a, 16.0);
  let weight = spatial * (facing4 * facing4 + 0.02) * exp(-apart) * trust;
  return vec4f(light.rgb * weight, weight);
}

fn storeFiltered(pixel: vec2i, light: vec4f, sum: vec4f) {
  let blurred = vec4f(sum.rgb / max(sum.w, 1e-6), light.a);
  textureStore(irradianceOut, pixel, select(blurred, light, light.a >= ENOUGH_SAMPLES));
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  var top = vec2i(id.xy);
  if (PAIRED) { top.y += top.y / SPACING * SPACING; }
  if (!onScreen(top)) { return; }
  let bottom = top + vec2i(0, SPACING);
  let paired = PAIRED && onScreen(bottom);
  let topLight = textureLoad(irradianceIn, top, 0);
  var bottomLight: vec4f;
  if (paired) { bottomLight = textureLoad(irradianceIn, bottom, 0); }
  if (topLight.a >= ENOUGH_SAMPLES && (!paired || bottomLight.a >= ENOUGH_SAMPLES)) {
    textureStore(irradianceOut, top, topLight);
    if (paired) { textureStore(irradianceOut, bottom, bottomLight); }
    return;
  }

  let first = centreAt(top, topLight);
  var second: Centre;
  if (paired) { second = centreAt(bottom, bottomLight); }
  // Clip the footprint once, including partial pairs at the bottom edge.
  let low = min(top / SPACING, vec2i(2));
  let high = min((vec2i(view.size) - 1 - top) / SPACING, vec2i(2, select(2, 3, PAIRED)));
  var topSum = vec4f(0.0);
  var bottomSum = vec4f(0.0);
  for (var y = -low.y; y <= high.y; y++) {
    for (var x = -low.x; x <= high.x; x++) {
      let q = top + vec2i(x, y) * SPACING;
      let light = textureLoad(irradianceIn, q, 0);
      let shape = textureLoad(normalBuffer, q, 0);
      let brightness = luminance(light.rgb);
      if (y <= 2) { topSum += tap(first, q, shape, light, brightness, kernel(x) * kernel(y)); }
      if (paired && y >= -1) { bottomSum += tap(second, q, shape, light, brightness, kernel(x) * kernel(y - 1)); }
    }
  }
  storeFiltered(top, topLight, topSum);
  if (paired) { storeFiltered(bottom, bottomLight, bottomSum); }
}
