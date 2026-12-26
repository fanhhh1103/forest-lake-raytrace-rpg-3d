// Copies an image into a texture, or into the next smaller copy of itself.
@group(0) @binding(0) var image: texture_2d<f32>;
@group(0) @binding(1) var relief: texture_2d<f32>;
@group(0) @binding(2) var linearClamp: sampler;
@group(0) @binding(3) var<uniform> hasRelief: f32;

struct Corner { @builtin(position) clip: vec4f, @location(0) uv: vec2f }

@vertex
fn vs(@builtin(vertex_index) index: u32) -> Corner {
  let uv = vec2f(f32(index & 1u), f32(index >> 1u)) * 2.0;
  return Corner(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.0, 1.0), uv);
}

@fragment
fn fs(in: Corner) -> @location(0) vec4f {
  let colour = textureSample(image, linearClamp, in.uv);
  let height = textureSample(relief, linearClamp, in.uv).r;
  return vec4f(colour.rgb, mix(colour.a, height, hasRelief));
}
