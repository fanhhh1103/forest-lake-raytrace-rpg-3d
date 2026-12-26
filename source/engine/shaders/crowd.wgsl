// Everything that moves: the girls, the tackle, the fish, coins and signs. All of it is drawn afresh every
// frame as solid meshes, once for the eye, once for the mirror of the lake and once for the sun.
// Expects view.wgsl.

// The alpha channel of the RGB10A2 normal carries the kind of surface.
const PLAIN = 0u;
const GLOWING = 1u; // its strength is in the alpha of the albedo
const CLOTH = 2u;
const METAL = 3u;

struct Thing {
  joint: u32, // the first of its joints
  kind: u32, // 0 for the girls, 1 for props whose texture coordinate names a finish
  floorY: f32, // nothing of it sinks below
  shine: f32,
  tint: vec4f,
}

const SUN_RANGE = 2.4; // depth of the shadow map, in half widths

// Place in the shadow map: -1 to 1 across, and the distance toward the sun in metres.
fn sunPlace(p: vec3f) -> vec3f {
  return transpose(basisAround(view.sunDirection)) * (p - view.crowd.xyz) * vec3f(vec2f(1.0 / view.crowd.w), 1.0);
}

// Whether the sun gets past what a texel of the shadow map holds. An empty texel stops nothing.
fn sunPasses(depth: f32, height: f32) -> f32 {
  return select(0.0, 1.0, depth >= 1.0 || (0.5 - depth) * SUN_RANGE * view.crowd.w < height + 0.025);
}
