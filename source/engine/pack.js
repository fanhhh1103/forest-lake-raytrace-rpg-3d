// Reads what tools/bake wrote: one gzipped file with a JSON header and typed arrays behind it.
const TYPES = { Uint8Array, Uint16Array, Uint32Array, Float32Array }
const align = (n) => (n + 7) & ~7

// Puts bytes back that tools/bake/pack.mjs sorted by their place in a vertex: `stride` numbers make one.
const UNSIGNED = { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array }
export function plain(bytes, Type, [stride, delta]) {
  const row = stride * Type.BYTES_PER_ELEMENT, rows = bytes.length / row
  const out = new Uint8Array(bytes.length)
  for (let p = 0, from = 0; p < row; p++) for (let to = p, r = 0; r < rows; r++, to += row) out[to] = bytes[from++]
  if (delta) {
    const words = new UNSIGNED[Type.BYTES_PER_ELEMENT](out.buffer)
    for (let i = stride; i < words.length; i++) words[i] += words[i - stride]
  }
  return new Type(out.buffer)
}

export async function readPack(url, { signal, onBytes = () => {} } = {}) {
  let response
  try {
    response = await fetch(url, { signal })
  } catch (error) {
    throw Error(`无法下载 ${url}，请检查网络。${error.message}`)
  }
  if (!response.ok) throw Error(`下载失败（HTTP ${response.status}） ${url}`)
  const counted = response.body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        onBytes(chunk.byteLength)
        controller.enqueue(chunk)
      },
    }),
  )
  const buffer = await new Response(counted.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if (new TextDecoder().decode(new Uint8Array(buffer, 0, 4)) !== 'LAKE') throw Error(`文件损坏，请重新加载。${url}`)
  const length = new DataView(buffer).getUint32(4, true)
  const { info, sections } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 8, length)))
  const start = align(8 + length)
  const ready = {}
  const get = (name) => {
    const { type, at, length: count, shuffle } = sections[name]
    const Type = TYPES[type]
    if (!shuffle) return new Type(buffer, start + at, count)
    return (ready[name] ??= plain(new Uint8Array(buffer, start + at, count * Type.BYTES_PER_ELEMENT), Type, shuffle))
  }
  return { info, has: (name) => name in sections, get }
}

// Colour that belongs to see-through texels has to survive, because the shader filters it.
export const decode = (bytes) =>
  createImageBitmap(new Blob([bytes], { type: 'image/webp' }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
