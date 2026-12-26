// Draws what moves. Expects view.wgsl and crowd.wgsl.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<storage, read> things: array<Thing>;
@group(0) @binding(2) var<storage, read> joints: array<mat4x4f>;

@group(1) @binding(0) var coat: texture_2d<f32>;
@group(1) @binding(1) var coatSampler: sampler;

struct Vertex {
  @builtin(instance_index) thing: u32,
  @location(0) position: vec3f,
  @location(1) normal: vec4f,
  @location(2) colour: vec4f, // roughness in alpha
  @location(3) uv: vec2f, // of the coat, or a finish and a second number
  @location(4) joint: vec4u,
  @location(5) weight: vec4f,
}

struct Drawn {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) colour: vec4f,
  @location(2) uv: vec2f,
  @location(3) point: vec3f,
  @location(4) rest: vec3f,
  @location(5) @interpolate(flat) thing: u32,
}

fn posed(v: Vertex) -> Drawn {
  let thing = things[v.thing];
  let total = max(dot(v.weight, vec4f(1.0)), 1e-4);
  var m = joints[thing.joint + v.joint.x] * (v.weight.x / total);
  for (var i = 1; i < 4; i++) {
    if (v.weight[i] > 0.0) { m += joints[thing.joint + v.joint[i]] * (v.weight[i] / total); }
  }
  var p = (m * vec4f(v.position, 1.0)).xyz;
  p.y = max(p.y, thing.floorY);
  return Drawn(vec4f(), (m * vec4f(v.normal.xyz, 0.0)).xyz, v.colour, v.uv, p, v.position, v.thing);
}

@vertex
fn seenByCamera(v: Vertex) -> Drawn {
  var out = posed(v);
  out.clip = steadyPosition(out.point);
  return out;
}

@vertex
fn seenByLake(v: Vertex) -> Drawn {
  var out = posed(v);
  out.clip = steadyPosition(vec3f(out.point.x, 2.0 * view.lake.x - out.point.y, out.point.z));
  return out;
}

@vertex
fn seenBySun(v: Vertex) -> Drawn {
  var out = posed(v);
  let place = sunPlace(out.point);
  out.clip = vec4f(place.xy, 0.5 - place.z / (SUN_RANGE * view.crowd.w), 1.0);
  return out;
}

fn luck(n: f32) -> vec2f {
  let bits = scramble(u32(n));
  return vec2f(f32(bits & 0xffffu), f32(bits >> 16u)) / 65535.0;
}

// How visible a pattern is when its threads are this many samples wide. Finer ones would shimmer.
fn visible(width: vec2f) -> f32 {
  let coarse = 1.0 - smoothstep(vec2f(0.16), vec2f(0.62), width);
  return coarse.x * coarse.y;
}

// Threads that pass over and under each other, from -1 to 1.
fn weave(uv: vec2f, width: vec2f) -> f32 {
  let thread = 1.0 - 4.0 * abs(fract(uv) - 0.5);
  let over = select(1.0, -1.0, (i32(floor(uv.x)) + i32(floor(uv.y))) % 2 == 0);
  return over * (thread.x - thread.y) * 0.5 * visible(width);
}

// Uneven yarn, dye and wear: smooth noise from -1 to 1.
fn mottle(uv: vec2f, width: vec2f) -> f32 {
  let cell = floor(uv);
  let f = smoothstep(vec2f(0.0), vec2f(1.0), uv - cell);
  let row = vec2f(cell.y, cell.y + 1.0) * 4099.0 + cell.x + 1e6;
  let low = mix(luck(row.x).x, luck(row.x + 1.0).x, f.x);
  let high = mix(luck(row.y).x, luck(row.y + 1.0).x, f.x);
  return (mix(low, high, f.y) * 2.0 - 1.0) * visible(width);
}

struct Seen {
  @location(0) albedo: vec4f, // square-root encoded, roughness or glow in alpha
  @location(1) normal: vec4f,
}

struct Skin { colour: vec3f, normal: vec3f, roughness: f32, kind: u32 }

// Wool yarn of about two millimetres, spun and dyed by hand. No gloss anywhere on the girls.
fn cloth(colour: vec3f, normal: vec3f, rest: vec3f, roughness: f32) -> Skin {
  let uv = vec2f(rest.x + rest.z * 0.76, rest.y + rest.x * 0.19);
  let width = fwidth(uv);
  let yarn = weave(uv * 520.0, width * 520.0);
  let slub = mottle(uv * vec2f(40.0, 300.0), width * vec2f(40.0, 300.0));
  let dye = mottle(uv * 19.0, width * 19.0) + 0.6 * mottle(uv * 47.0, width * 47.0);
  let dyed = colour * (1.0 + 0.16 * yarn + 0.09 * slub + 0.07 * dye);
  return Skin(dyed, normal, clamp(roughness + 0.06 * yarn, 0.72, 1.0), CLOTH);
}

// Overlapping scales, laid out on the flanks. Each one tilts a little and has a bright rim.
fn scales(colour: vec3f, normal: vec3f, rest: vec3f, turn: vec3f) -> Skin {
  let uv = vec2f(rest.x * 25.0, rest.y * 29.0 + abs(rest.z) * 14.0);
  let width = fwidth(uv);
  let shown = visible(width * 0.8) * smoothstep(0.62, 0.5, rest.x) * smoothstep(-0.98, -0.9, rest.x);
  let row = floor(uv.y);
  let shifted = vec2f(uv.x + 0.5 * (row - 2.0 * floor(row * 0.5)), uv.y);
  let q = fract(shifted) - vec2f(0.5, 0.0);
  let away = length(vec2f(q.x, q.y * 0.86));
  let rim = smoothstep(0.62, 0.5, away) - smoothstep(0.5, 0.36, away);
  let luster = luck(floor(shifted.x) * 57.0 + row * 131.0 + 40000.0).x;
  let tone = 1.0 + shown * (0.3 * rim - 0.16 * smoothstep(0.5, 0.85, away) + 0.16 * (luster - 0.5));
  let bent = normalize(normal + turn * (q.x * 0.34 * shown));
  return Skin(colour * tone, bent, mix(0.42, 0.3, shown * luster), PLAIN);
}

fn finished(in: Drawn, normal: vec3f) -> Skin {
  let colour = in.colour.rgb;
  let tag = u32(in.uv.x + 0.01);
  let rest = in.rest;
  switch (tag) {
    case 10u: { return Skin(colour, normal, 0.35, GLOWING); }
    case 12u: { return Skin(colour, normal, 0.26, METAL); }
    case 30u, 31u, 32u, 33u: { return scales(colour, normal, rest, normalize(dpdx(in.point) * dpdx(rest.x) + dpdy(in.point) * dpdy(rest.x) + normal * 1e-4)); }
    case 34u: { // the shell of a crayfish: fine pits
      let uv = rest.xy * 90.0 + rest.z * 40.0;
      return Skin(colour * (1.0 + 0.12 * mottle(uv, fwidth(uv))), normal, 0.4, PLAIN);
    }
    case 4u: { // painted or bare wood
      let uv = vec2f(rest.x + 0.7 * rest.z, rest.y) * vec2f(150.0, 9.0);
      return Skin(colour * (1.0 + 0.2 * mottle(uv, fwidth(uv))), normal, 0.66, PLAIN);
    }
    case 40u: { // cork
      let uv = vec2f(rest.x + rest.z, rest.y) * 210.0;
      let pits = mottle(uv, fwidth(uv));
      return Skin(colour * (1.0 - 0.34 * smoothstep(0.3, 0.8, pits) + 0.08 * pits), normal, 0.9, PLAIN);
    }
    case 41u: { // wound carbon under a satin coat
      let uv = vec2f(atan2(rest.x, rest.z) * 5.0 + rest.y * 90.0, rest.y * 110.0);
      let fibre = weave(uv, fwidth(uv));
      return Skin(colour * (1.0 + 0.5 * fibre), normal, 0.36, PLAIN);
    }
    case 42u: { // bamboo
      let uv = vec2f(atan2(rest.x, rest.z) * 9.0, rest.y * 13.0);
      return Skin(colour * (1.0 + 0.1 * mottle(uv, fwidth(uv))), normal, 0.55, PLAIN);
    }
    case 39u: { return Skin(colour, normal, 0.38, PLAIN); } // lacquer
    case 45u: { return Skin(colour, normal, 0.3, PLAIN); } // line
    case 47u: { // the skin between the rays of a fin lets light through
      return Skin(colour, normal, 0.8, CLOTH);
    }
    default: { return Skin(colour, normal, 0.62, PLAIN); }
  }
}

@fragment
fn drawThing(in: Drawn) -> Seen {
  let thing = things[in.thing];
  let texel = textureSample(coat, coatSampler, vec2f(in.uv.x, 1.0 - in.uv.y)).rgb;
  var normal = normalize(in.normal);
  if (dot(normal, eyeward(in.point)) < 0.0) { normal = -normal; } // thin things have two sides
  let made = finished(in, normal);
  let worn = cloth(texel, normal, in.rest, in.colour.a);
  let isGirl = thing.kind == 0u;
  let colour = clamp(select(made.colour, worn.colour, isGirl) * thing.tint.rgb, vec3f(0.0), vec3f(1.0));
  let kind = select(made.kind, worn.kind, isGirl);
  let roughness = select(made.roughness, worn.roughness, isGirl);
  return Seen(vec4f(sqrt(colour), clamp(roughness + thing.shine, 0.0, 1.0)), vec4f(select(made.normal, worn.normal, isGirl) * 0.5 + 0.5, f32(kind) / 3.0));
}

// The mirror shows nothing that is under water. Its own side is told by the eye below the lake.
@fragment
fn drawMirrored(in: Drawn) -> Seen {
  if (in.point.y < view.lake.x) { discard; }
  let thing = things[in.thing];
  let texel = textureSample(coat, coatSampler, vec2f(in.uv.x, 1.0 - in.uv.y)).rgb;
  var normal = normalize(in.normal);
  let eye = vec3f(view.eye.x, 2.0 * view.lake.x - view.eye.y, view.eye.z);
  if (dot(normal, eye - in.point) < 0.0) { normal = -normal; }
  let tag = u32(in.uv.x + 0.01);
  let isGirl = thing.kind == 0u;
  let kind = select(select(PLAIN, GLOWING, tag == 10u), CLOTH, isGirl);
  let colour = clamp(select(in.colour.rgb, texel, isGirl) * thing.tint.rgb, vec3f(0.0), vec3f(1.0));
  return Seen(vec4f(sqrt(colour), select(select(0.6, 0.35, tag == 10u), 0.85, isGirl)), vec4f(normal * 0.5 + 0.5, f32(kind) / 3.0));
}
