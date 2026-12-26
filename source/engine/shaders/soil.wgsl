// Reads the ground layers. Expects world.wgsl and the soil texture, which repeats with the window.

// The share of every ground layer. They add up to about one.
fn groundBlend(p: vec2f) -> vec4f { return textureSampleLevel(soil, linearRepeat, p / WINDOW, 0.0); }
