// Shared by every frame pass: the view, the sky and small maths helpers.
//
// The camera has a real lens. Every pixel looks along a direction of its own, so whatever depends on
// the eye (mirror images, highlights, refraction) asks for the direction at its place.

// Bounds of a voxel brick.
struct BrickPart {
  corner: vec3f, cosine: f32, // scaled to convert metres to voxels
  sine: f32, voxelMetres: f32,
  low: u32, // occupied bounds in blocks, 3 x 5 bits. Then the start of the directory
  high: u32, // upper bounds, then width and height in blocks, 5 bits each
}

struct View {
  right: vec3f, focal: f32, // focal length in pixels
  up: vec3f, near: f32,
  toEye: vec3f, frame: f32, // the axis of the lens, against the view
  eye: vec3f, moved: f32, // whether the camera moved since the last traced frame
  previousRight: vec3f, previousFocal: f32,
  previousUp: vec3f, focusDistance: f32,
  previousToEye: vec3f, glow: f32, // how bright lamps look
  previousEye: vec3f, feast: f32, // share of the festival lanterns that burn
  size: vec2f, jitter: vec2f,
  sunDirection: vec3f, sunRadius: f32,
  sunColour: vec3f, historyLimit: f32,
  zenith: vec3f, cacheRefreshes: f32, // since the light last changed
  horizon: vec3f, exposure: f32,
  lampColour: vec3f, lampCount: f32,
  time: f32, water: f32, // seconds, and one of the states below
  fireCount: f32, debugView: f32,
  cacheCorner: vec2f, // of the light cache, in whole cells
  haze: vec2f, // metres where it starts, and its density
  marker: vec4f, // a ring on the ground: its middle, radius and strength
  wake: vec4f, // the grid of wake.wgsl: its corner and width in metres, and whether anything is on it
  stage: vec4f, // pixels around everything that moves: left, top, right, bottom
  lake: vec4f, // the level of the lake, how strongly the livewell is stirred, and padding
  crowd: vec4f, // the middle of everything that moves, and half the width that its shadow map covers
  fires: array<vec4f, 8>, // centre and strength, MAX_FIRES in sizes.js
  feet: array<vec4f, 8>, // where someone stands, and how far they darken the ground
  lamps: array<vec4f, 96>, // pairs: place and power, then radius and tint. A negative radius spares the lake
}

// A travelling gust with a shorter crosswind. Anchored to the world at every camera heading.
fn breeze(p: vec3f) -> vec3f {
  let phase = dot(p.xz, vec2f(0.81, 0.59)) - view.time * 2.2;
  let gust = sin(phase * 0.63 + p.y * 0.47) + 0.46 * sin(phase * 1.41 - p.z);
  let eddy = sin(phase * 2.9 + p.y * 4.0 + 2.0 * p.x);
  return vec3f(0.022, 0.004, 0.013) * gust + vec3f(-0.006, 0.009, 0.008) * eddy;
}

// Local light is added after temporal filtering so the flame can flicker
// without restarting the path tracer. Use the same phase on skin and ground.
fn fireFalloff(delta: vec3f, normal: vec3f, t: f32) -> f32 {
  let d2 = dot(delta, delta);
  if (d2 > 25.0) { return 0.0; }
  let pulse = 1.0 + 0.1 * sin(t * 9.1) + 0.064 * sin(t * 16.4) + 0.05 * sin(t * 26.3);
  let facing = max(0.0, dot(normal, delta) * inverseSqrt(d2 + 0.04));
  return pulse * (0.12 + 0.88 * facing) * (1.0 - smoothstep(9.0, 25.0, d2)) / (0.36 + d2);
}

fn fireLight(point: vec3f, normal: vec3f) -> vec3f {
  var light = vec3f(0.0);
  for (var i = 0u; i < u32(view.fireCount); i++) {
    let fire = view.fires[i];
    if (fire.w == 0.0) { continue; }
    let delta = fire.xyz + vec3f(0.0, 0.42, 0.0) - point;
    light += vec3f(3.8, 1.08, 0.19) * fire.w * fireFalloff(delta, normal, view.time + fire.x);
  }
  return light;
}

const WATER_NONE = 0.0; // no water on screen
const WATER_NEW = 1.0; // water came into view, so nothing is known about it yet
const WATER_FOLLOWED = 2.0;
// Albedo alpha is 0 on land, 1 on leaves and 0.75 on grass. 0.25 marks a lamp and 0.20 a festival lantern.
const LAMP = 0.25;
const FEAST_LAMP = 0.20;

const FEAST_GLOW = vec3f(5.0, 0.58, 0.04); // light that a festival lantern sends to the eye
const HORIZON = 900.0; // metres at which the sky is taken to be

const PI = 3.14159265;

// "Height" is the distance toward the eye along the axis of the lens, so it is negative in front of it
// and grows toward the camera. The depth buffer keeps it as one over the distance.
fn toDepth(height: f32) -> f32 { return 1.0 + view.near / height; }
fn fromDepth(depth: f32) -> f32 { return -view.near / max(1.0 - depth, 1e-7); }
fn heightOf(point: vec3f) -> f32 { return dot(point - view.eye, view.toEye); }

// Screen pixels that a metre covers at a height.
fn pixelsPerMetreAt(height: f32) -> f32 { return view.focal / max(-height, 0.05); }

// The way from the eye through a place on screen, one metre long along the axis.
fn rayThrough(place: vec2f) -> vec3f {
  let offset = (place - view.size * 0.5) * vec2f(1.0, -1.0) / view.focal;
  return view.right * offset.x + view.up * offset.y - view.toEye;
}

fn eyeward(point: vec3f) -> vec3f { return normalize(view.eye - point); }

fn placeAt(pixel: vec2f, height: f32) -> vec3f { return view.eye - rayThrough(pixel - view.jitter) * height; }
fn worldPosition(pixel: vec2f, depth: f32) -> vec3f { return placeAt(pixel, fromDepth(depth)); }

// The inverse, without the jitter.
fn screenPosition(point: vec3f) -> vec2f {
  let offset = point - view.eye;
  let away = max(-dot(offset, view.toEye), 1e-3);
  return vec2f(dot(offset, view.right), -dot(offset, view.up)) * (view.focal / away) + view.size * 0.5;
}

fn clipPosition(point: vec3f) -> vec4f {
  let offset = point - view.eye;
  let away = -dot(offset, view.toEye);
  let shift = view.jitter * vec2f(1.0, -1.0) * away;
  let place = vec2f(dot(offset, view.right), dot(offset, view.up)) * view.focal + shift;
  return vec4f(place * 2.0 / view.size, away - view.near, away);
}

// The same without the jitter, for what is drawn afresh every frame and smoothed by its own samples.
fn steadyPosition(point: vec3f) -> vec4f {
  let offset = point - view.eye;
  let away = -dot(offset, view.toEye);
  return vec4f(vec2f(dot(offset, view.right), dot(offset, view.up)) * view.focal * 2.0 / view.size, away - view.near, away);
}

// Where the middle of this pixel was in the last traced frame, and how high it lay then.
fn previousPlace(pixel: vec2i, height: f32) -> vec3f {
  let middle = vec2f(pixel) + 0.5;
  if (view.moved == 0.0) { return vec3f(middle, height); }
  return previousPoint(view.eye - rayThrough(middle) * height);
}

fn previousPoint(point: vec3f) -> vec3f {
  let offset = point - view.previousEye;
  let before = dot(offset, view.previousToEye);
  let scale = view.previousFocal / max(-before, 1e-3);
  return vec3f(vec2f(dot(offset, view.previousRight), -dot(offset, view.previousUp)) * scale + view.size * 0.5, before);
}

fn onScreen(pixel: vec2i) -> bool {
  return all(pixel >= vec2i(0)) && all(pixel < vec2i(view.size));
}

fn sky(direction: vec3f) -> vec3f {
  let gradient = mix(view.horizon, view.zenith, pow(max(direction.y, 0.0), 0.45));
  let glow = pow(max(dot(direction, view.sunDirection), 0.0), 24.0);
  return gradient + view.sunColour * glow * 0.06;
}

// A pixel with this many samples is finished. It rests until the light changes, which lowers
// the history limit. Keep in step with engine.js
const FINISHED = 256.0;

fn isFinished(samples: f32) -> bool { return min(samples, view.historyLimit) >= FINISHED; }

fn luminance(colour: vec3f) -> f32 { return dot(colour, vec3f(0.2126, 0.7152, 0.0722)); }

// --- Random numbers -------------------------------------------------------

var<private> seed: u32;

fn scramble(value: u32) -> u32 {
  let state = value * 747796405u + 2891336453u;
  let word = ((state >> ((state >> 28u) + 4u)) ^ state) * 277803737u;
  return (word >> 22u) ^ word;
}

fn random() -> f32 {
  seed = scramble(seed);
  return f32(seed >> 8u) / 16777216.0;
}

fn random2() -> vec2f { return vec2f(random(), random()); }

// Rounds to a 16-bit float, up or down by chance, so that the average stays exact. Plain
// rounding makes a running mean drift a little further with every frame.
fn fairHalf(value: vec4f) -> vec4f {
  let unit = exp2(floor(log2(max(abs(value), vec4f(1e-4)))) - 10.0);
  return floor(value / unit + vec4f(random2(), random2())) * unit;
}

fn basisAround(n: vec3f) -> mat3x3f {
  let s = select(-1.0, 1.0, n.z >= 0.0);
  let a = -1.0 / (s + n.z);
  let b = n.x * n.y * a;
  return mat3x3f(vec3f(1.0 + s * n.x * n.x * a, s * b, -s * n.x), vec3f(b, s + n.y * n.y * a, -n.y), n);
}

fn cosineDirection(n: vec3f, xi: vec2f) -> vec3f {
  let r = sqrt(xi.x);
  let phi = 2.0 * PI * xi.y;
  return basisAround(n) * vec3f(r * cos(phi), r * sin(phi), sqrt(1.0 - xi.x));
}

fn sphereDirection(xi: vec2f) -> vec3f {
  let y = 1.0 - 2.0 * xi.x;
  let r = sqrt(max(0.0, 1.0 - y * y));
  let phi = 2.0 * PI * xi.y;
  return vec3f(r * cos(phi), y, r * sin(phi));
}

fn sunSample(xi: vec2f) -> vec3f {
  let r = sqrt(xi.x) * view.sunRadius;
  let phi = 2.0 * PI * xi.y;
  return normalize(basisAround(view.sunDirection) * vec3f(r * cos(phi), r * sin(phi), 1.0));
}
