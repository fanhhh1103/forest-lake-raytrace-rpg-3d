// Finds what was already known about a surface before the camera moved. Expects view.wgsl and a texture
// named `shapeBefore`: normal and height of the last traced frame.

// How far two heights may lie apart and still belong to one surface.
fn sameSurface(height: f32, before: f32, leaf: bool) -> bool {
  let room = select(0.05 + 0.007 * abs(height), 0.3 + 0.02 * abs(height), leaf);
  return abs(height - before) < room;
}

// The nearest pixel of the last frame that showed this surface, or -1.
fn sourceOf(pixel: vec2i, height: f32, leaf: bool) -> vec2i {
  if (view.moved == 0.0) { return pixel; }
  let place = previousPlace(pixel, height);
  let source = vec2i(floor(place.xy));
  if (!onScreen(source) || place.z > -view.near) { return vec2i(-1); }
  for (var i = 0; i < 5; i++) {
    let q = clamp(source + vec2i(select(0, 3 - 2 * i, i == 1 || i == 2), select(0, 7 - 2 * i, i > 2)), vec2i(0), vec2i(view.size) - 1);
    if (sameSurface(place.z, textureLoad(shapeBefore, q, 0).a, leaf)) { return q; }
  }
  return vec2i(-1);
}
