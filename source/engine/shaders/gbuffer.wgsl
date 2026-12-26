// Rasterises what the camera sees. This replaces primary rays.

@group(0) @binding(0) var<uniform> view: View;
@group(0) @binding(1) var<uniform> world: World;
@group(0) @binding(2) var heights: texture_2d<f32>;
@group(0) @binding(3) var linearRepeat: sampler;
@group(0) @binding(4) var soil: texture_2d<f32>;
@group(0) @binding(5) var groundAlbedo: texture_2d_array<f32>;
@group(0) @binding(6) var groundDetail: texture_2d_array<f32>;
@group(0) @binding(7) var<storage, read> instances: array<Instance>;
@group(0) @binding(9) var<storage, read> visible: array<u32>; // ids of plants, and how see-through they are

struct Pixel {
  @location(0) albedo: vec4f, // square-root encoded, leaf mask or basin depth in alpha
  @location(1) normal: vec4f, // height in alpha, so the filter reads one texture less
}

// --- Terrain: one instance per chunk in view ------------------------------
//
// Corners lie on the texels of the heights, so what is drawn is what rays meet.

struct Ground {
  @builtin(position) clip: vec4f,
  @location(0) point: vec2f,
}

fn groundVertex(texel: vec2u, chunk: u32) -> Ground {
  let corner = world.corner + vec2f(vec2u(chunk % WINDOW_CHUNKS, chunk / WINDOW_CHUNKS)) * CHUNK;
  let p = corner + (vec2f(texel) + 0.5) / f32(CHUNK_TEXELS) * CHUNK;
  return Ground(clipPosition(vec3f(p.x, groundHeight(p), p.y)), p);
}

@vertex
fn gridVertex(@builtin(vertex_index) index: u32, @builtin(instance_index) chunk: u32) -> Ground {
  let stride = CHUNK_TEXELS + 1u;
  return groundVertex(vec2u(index % stride, index / stride), chunk);
}

@vertex
fn terrainVertex(@builtin(vertex_index) index: u32, @builtin(instance_index) chunk: u32) -> Ground {
  let quad = index / 6u;
  var corners = array(vec2u(0, 0), vec2u(0, 1), vec2u(1, 0), vec2u(1, 0), vec2u(0, 1), vec2u(1, 1));
  return groundVertex(vec2u(quad % CHUNK_TEXELS, quad / CHUNK_TEXELS) + corners[index % 6u], chunk);
}

// Two scales turned against each other hide the repeat.
fn groundLayer(maps: texture_2d_array<f32>, p: vec2f, layer: u32, lod: f32) -> vec4f {
  let a = textureSampleLevel(maps, linearRepeat, p / GROUND_METRES, layer, lod);
  let q = vec2f(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8) * 0.37;
  let b = textureSampleLevel(maps, linearRepeat, q / GROUND_METRES, layer, max(0.0, lod - 1.4));
  return mix(a, b, 0.5);
}

@fragment
fn terrainFragment(in: Ground) -> Pixel {
  let level = fromDepth(in.clip.z);
  let away = eyeward(placeAt(in.clip.xy, level));
  // Seen at a slant, a pixel covers more ground.
  let lod = max(0.0, log2(GROUND_TEXELS / pixelsPerMetreAt(level) / sqrt(max(away.y, 0.08))) - 0.4);
  var blend = groundBlend(in.point);
  var albedo = vec3f(0.0);
  var detail = vec3f(0.0, 0.0, 1e-4);
  var total = 0.0;
  for (var layer = 0u; layer < GROUND_LAYERS; layer++) {
    if (blend[layer] < 0.01) { continue; }
    let colour = groundLayer(groundAlbedo, in.point, layer, lod);
    // Raised parts of a layer cover the edge first.
    let weight = pow(blend[layer] * (0.3 + colour.a), 3.0);
    albedo += colour.rgb * weight;
    detail += (groundLayer(groundDetail, in.point, layer, lod).xyz * 2.0 - 1.0) * weight;
    total += weight;
  }
  detail = normalize(detail);
  // Soaked ground along the water is darker.
  let height = groundHeight(in.point) - waterLevel(in.point);
  albedo *= mix(0.5, 1.0, smoothstep(0.03, 0.16, height));
  let normal = normalize(groundNormal(in.point) + vec3f(detail.x, 0.0, -detail.y));
  return Pixel(vec4f(sqrt(albedo / max(total, 1e-5)), 0.0), vec4f(normal, level));
}

// --- Plants ---------------------------------------------------------------
//
// The meshes that TreeGen grew, at a level of detail that fits their size on screen. The impostor
// cards of this engine were pictures of the same meshes, taken from eight fixed sides.

struct PlantPart {
  reach: f32, uvReach: f32, tone: f32, leaf: f32,
  grass: f32, high: f32, pad: vec2f,
}

@group(1) @binding(0) var<uniform> part: PlantPart;
@group(1) @binding(1) var plantColour: texture_2d<f32>;
@group(1) @binding(2) var plantDetail: texture_2d<f32>;
@group(1) @binding(3) var plantSampler: sampler;

struct Plant {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) tint: vec3f,
  @location(3) point: vec3f, // relative to the root
  @location(4) @interpolate(flat) salt: u32,
  @location(5) @interpolate(flat) fade: f32,
}

fn leafTint(variation: f32) -> vec3f {
  let warm = variation - 0.5;
  let shade = 1.0 + 0.2 * (fract(variation * 7.3) - 0.5);
  return vec3f(1.0 + 0.35 * warm, 1.0 + 0.08 * warm, 1.0 - 0.2 * warm) * shade;
}

fn turned(p: vec3f, turn: f32) -> vec3f {
  return vec3f(cos(turn) * p.x + sin(turn) * p.z, p.y, cos(turn) * p.z - sin(turn) * p.x);
}

@vertex
fn plantVertex(
  @location(0) position: vec4f, @location(1) normal: vec4f, @location(2) uv: vec2f,
  @location(3) colour: vec4f, @builtin(instance_index) index: u32,
) -> Plant {
  let entry = visible[index];
  let id = entry & 0xffffffu;
  let item = instances[id];
  let turn = item.heading * PI / 4.0;
  let local = turned(position.xyz * part.reach, turn) * item.scale;
  var point = item.position + local;
  // Turf hugs the ground it grows on.
  if (part.grass > 0.5) { point.y = groundHeight(point.xz) + local.y; }
  let tint = colour.rgb * colour.rgb * part.tone * mix(vec3f(1.0), leafTint(item.tint), part.leaf);
  return Plant(clipPosition(point), turned(normal.xyz, turn), uv * part.uvReach, tint, local, scramble(id), f32(entry >> 24u) / 255.0);
}

// Coverage by chance. Accumulated frames turn it back into clean edges.
fn openForFire(point: vec3f) -> bool {
  for (var j = 0u; j < u32(view.fireCount); j++) {
    let relative = point - view.fires[j].xyz;
    let radius = length(relative.xz);
    if (relative.y < 0.6 && radius < 0.44) { return true; }
    // Tread down grass around the bed. Feather its edge back into the meadow.
    if (part.grass > 0.5 && radius < 2.15 && random() > smoothstep(1.45, 2.15, radius)) { return true; }
  }
  return false;
}

fn seedPixel(clip: vec4f, salt: u32) { seed = scramble(u32(clip.x) + scramble(u32(clip.y) + scramble(u32(view.frame) ^ salt))); }

@fragment
fn turfFragment(in: Plant) -> Pixel {
  let height = fromDepth(in.clip.z);
  let point = placeAt(in.clip.xy, height);
  var n = normalize(in.normal);
  if (dot(n, eyeward(point)) < 0.0) { n = -n; }
  seedPixel(in.clip, in.salt);
  if (view.fireCount > 0.0 && openForFire(point)) { discard; }
  return Pixel(vec4f(sqrt(clamp(in.tint, vec3f(0.0), vec3f(1.0))), 0.75), vec4f(n, height));
}

@fragment
fn plantFragment(in: Plant) -> Pixel {
  let albedo = textureSample(plantColour, plantSampler, in.uv);
  let detail = textureSample(plantDetail, plantSampler, in.uv).xyz * 2.0 - 1.0;
  let dx = dpdx(in.point);
  let dy = dpdy(in.point);
  let du = dpdx(in.uv);
  let dv = dpdy(in.uv);
  if (albedo.a < 0.43) { discard; }
  seedPixel(in.clip, in.salt);
  if (in.fade > 0.0 && random() < in.fade) { discard; }
  let height = fromDepth(in.clip.z);
  let point = placeAt(in.clip.xy, height);
  let away = eyeward(point);

  // Same tangent frame as in the capture of the cards, so meshes need no tangents.
  var n = normalize(in.normal);
  if (dot(n, away) < 0.0) { n = -n; }
  let tx = cross(dy, n);
  let ty = cross(n, dx);
  let t = tx * du.x + ty * dv.x;
  let b = tx * du.y + ty * dv.y;
  let scale = inverseSqrt(max(1e-12, max(dot(t, t), dot(b, b))));
  n = normalize(n * max(detail.z, 0.01) + (t * detail.x + b * detail.y) * scale);
  let facing = dot(n, away);
  if (facing < 0.02) { n = normalize(n + away * (0.02 - facing)); }
  let colour = clamp(albedo.rgb * in.tint, vec3f(0.0), vec3f(1.0));
  return Pixel(vec4f(sqrt(colour), part.leaf), vec4f(n, height));
}

struct Rigid {
  @builtin(position) clip: vec4f,
  @location(0) colour: vec3f,
  @location(1) normal: vec3f,
  @location(2) height: f32,
  @location(3) local: vec4f,
  @location(4) @interpolate(flat) finish: u32,
  @location(5) @interpolate(flat) tangent: vec3f,
  @location(6) @interpolate(flat) basinDepth: f32,
}

@vertex
fn rigidVertex(
  @location(0) position: vec3f, @location(1) normal: vec4f, @location(2) colour: vec4f,
  @location(3) uv: vec2f,
  @location(6) x: vec4f, @location(7) y: vec4f, @location(8) z: vec4f, @location(9) origin: vec4f,
) -> Rigid {
  let basis = mat3x3f(x.xyz, y.xyz, z.xyz);
  let point = basis * position + origin.xyz;
  let finish = u32(round(uv.x));
  // On a pitched roof the tile courses follow the ridge.
  let swapAxes = select(abs(normal.x) > 0.65, abs(normal.x) > abs(normal.z), finish == 3u);
  let along = select(x.xyz, z.xyz, swapAxes);
  return Rigid(clipPosition(point), sqrt(colour.rgb), basis * normal.xyz,
               heightOf(point), vec4f(position, f32(swapAxes)), finish, along, uv.y);
}

// Surface coordinates remain fixed to the building through camera turns.
fn fleck(p: vec2f) -> f32 {
  let cell = bitcast<vec2u>(vec2i(floor(p)));
  return f32(scramble(cell.x ^ scramble(cell.y)) >> 8u) / 16777216.0;
}

fn grain(p: vec2f) -> f32 {
  let f = smoothstep(vec2f(0.0), vec2f(1.0), fract(p));
  return mix(mix(fleck(p), fleck(p + vec2f(1, 0)), f.x),
             mix(fleck(p + vec2f(0, 1)), fleck(p + 1.0), f.x), f.y) - 0.5;
}

@fragment
fn rigidFragment(in: Rigid) -> Pixel {
  var normal = normalize(in.normal);
  let pixelsPerMetre = pixelsPerMetreAt(in.height);
  if (in.finish == 11u) { return Pixel(vec4f(in.colour*0.48, 0.20), vec4f(normal, in.height)); }
  if (in.finish == 10u) { return Pixel(vec4f(in.colour, 0.25), vec4f(normal, in.height)); }
  if (in.finish == 0u) {
    return Pixel(vec4f(in.colour, 0.0), vec4f(normal, in.height));
  }
  let horizontal = abs(normal.y) > 0.64;
  let side = in.local.w > 0.5;
  let roof = in.finish == 3u;
  let top = select(in.local.xz, in.local.zx, roof && side);
  let p = select(vec2f(select(in.local.x, in.local.z, side), in.local.y), top, horizontal);
  let detail = smoothstep(7.0, 47.0, pixelsPerMetre);
  let fine = grain(p * 42.0) * detail;
  let mottling = grain(p * 2.7) + grain(p * 9.0) * 0.6;
  var colour = in.colour * (1.0 + 0.085 * mottling + 0.14 * fine);
  let tangent = normalize(in.tangent - dot(normal, in.tangent) * normal);
  let across = cross(normal, tangent);
  if (in.finish == 2u || in.finish == 5u || in.finish == 8u) {
    // Staggered travertine, with a sliver of bevel on either side of a joint.
    let road = in.finish != 2u;
    let forum = in.finish == 8u;
    let slab = select(vec2f(0.78, 0.52), vec2f(1.22, 0.84), forum);
    let size = select(vec2f(0.62, 0.31), slab, road);
    var q = p / size;
    q.x += floor(q.y) * 0.5 + 0.2 * fleck(vec2f(0.0, floor(q.y)));
    q += vec2f(fine, grain(p * 23.0)) * 0.028;
    if (road) {
      q += vec2f(mottling, grain(p * 3.8)) * select(0.09, 0.035, forum);
    }
    let block = fleck(q);
    let joint = (0.5 - abs(fract(q) - 0.5)) * size;
    let seam = min(joint.x, joint.y) + fine * 0.012;
    let bevel = sign(fract(q) - 0.5) * (1.0 - smoothstep(vec2f(0.0), vec2f(0.029), joint));
    normal = normalize(normal + (tangent * bevel.x + across * bevel.y) * 0.22 * detail);
    let wear = select(0.18, 0.29, road);
    let grout = select(0.019, 0.042, road);
    colour *= (1.0 + (block - 0.5) * wear) * (1.0 - (0.13 + 0.38 * detail) * (1.0 - smoothstep(0.0, grout, seam)));
    if (road) {
      let weather = grain(p * 0.36) + 0.45 * mottling + fine;
      let dust = smoothstep(-0.6, 0.8, weather);
      colour *= mix(vec3f(0.69, 0.63, 0.57), vec3f(1.07, 1.04, 1.0), dust);
      normal = normalize(normal + detail * vec3f(fine, 0.0, mottling) * 0.19);
      if (forum) {
        colour *= 1.0;
      } else {
        // Basalt on the gate roads, pale kerbs and smaller setts in the side streets.
        let offset = min(abs(p.x), abs(p.y));
        let rut = abs(offset - 0.72 + mottling * 0.045);
        let wheel = 0.84 + 0.16 * smoothstep(0.0, 0.16, rut);
        let basalt = vec3f(0.48, 0.53, 0.59) * wheel;
        let kerb = 1.0 - smoothstep(0.15, 0.19, abs(offset - 3.15));
        let surface = mix(basalt, vec3f(0.74, 0.72, 0.71), step(3.15, offset));
        colour *= mix(surface, vec3f(1.12, 1.06, 0.96), kerb);
      }
    }
  } else if ((roof && horizontal) || in.finish == 9u) {
    // The cover tiles curve across their width. Use the building axes even
    // on their steep sides so the seams wrap across the whole profile.
    let cover = in.finish == 9u;
    let course = select(p, in.local.xz, cover) / vec2f(0.38, 0.49);
    let channel = floor(course.x + select(0.0, 0.5, cover));
    let down = abs(course.y) + fleck(vec2f(channel, 0.0)) * 0.14;
    let clay = fleck(vec2f(channel, floor(down)));
    let seam = 1.0 - smoothstep(0.0, 0.16, fract(down));
    let toe = smoothstep(0.84, 1.0, fract(down));
    let hollow = 1.0 - smoothstep(0.16, 0.47, abs(fract(course.x) - 0.5));
    let relief = select(0.55 + 0.39 * hollow, 1.07, cover);
    let weight = smoothstep(4.0, 16.0, pixelsPerMetre);
    colour *= mix(0.88, relief * (1.0 - 0.46 * seam + 0.13 * toe), weight);
    colour *= vec3f(0.82, 0.76, 0.74) + vec3f(0.32, 0.41, 0.37) * clay;
  } else if (in.finish == 4u) {
    colour *= 1.0 + grain(p * vec2f(51.0, 3.0)) * detail * 0.29;
  } else if (in.finish == 6u) {
    // Falling streams catch the light as they descend from the upper bowl.
    colour *= 1.0 + grain(vec2f(p.x * 5.0, p.y * 19.0 + view.time * 22.0)) * 0.54;
  } else if (in.finish == 7u) {
    colour *= 1.0 + 0.04 * sin(p.x * 37.0);
  }
  // Road dust and a darker foot on walls where paving meets plaster.
  if (!horizontal) {
    let patina = smoothstep(0.0, 0.91, in.local.y + mottling * 0.39);
    colour *= mix(vec3f(0.53, 0.49, 0.46), vec3f(1.0), patina);
    colour *= 1.0 + detail * grain(p * vec2f(6.8, 1.2)) * 0.12;
  }
  return Pixel(vec4f(colour, 0.0), vec4f(normal, in.height));
}
