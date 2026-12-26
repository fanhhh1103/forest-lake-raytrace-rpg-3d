// Reads the height of the ground and of the water above it. Expects world.wgsl and a texture named
// `heights`, which repeats with the window.

fn groundHeight(p: vec2f) -> f32 {
  return textureSampleLevel(heights, linearRepeat, p / WINDOW, 0.0).x;
}

// The livewell in front of the shop holds real water as well. Keep in step with TANK in lakeside.js:
// shop-local metres of its middle and half its inner size, then the height of its water.
const TOWN = vec2f(-471.0, 141.0);
const TANK_MIDDLE = vec2f(-3.12, 3.69);
const TANK_HALF = vec2f(0.95, 0.56);
const TANK_LEVEL = 11.13;

fn inTank(p: vec2f) -> bool {
  let d = p - TOWN;
  let local = vec2f(d.y - d.x, -d.x - d.y) * 0.70710678;
  return all(abs(local - TANK_MIDDLE) < TANK_HALF);
}

// Every lake and stream has a height of its own. Far from water the level lies deep below ground.
fn waterLevel(p: vec2f) -> f32 {
  if (all(abs(p - TOWN) < vec2f(7.0)) && inTank(p)) { return TANK_LEVEL; }
  return textureSampleLevel(heights, linearRepeat, p / WINDOW, 0.0).y;
}

fn groundNormal(p: vec2f) -> vec3f {
  let e = 0.5;
  let dx = groundHeight(p + vec2f(e, 0.0)) - groundHeight(p - vec2f(e, 0.0));
  let dz = groundHeight(p + vec2f(0.0, e)) - groundHeight(p - vec2f(0.0, e));
  return normalize(vec3f(-dx, 2.0 * e, -dz));
}
