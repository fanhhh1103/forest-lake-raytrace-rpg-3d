// A small container: one JSON header and typed arrays behind it, gzipped as a whole. engine/pack.js reads it.
import { writeFileSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { deflateSync, gzipSync } from 'node:zlib'
import { plain } from '../../engine/pack.js'
import { execFileSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { tmpdir } from 'node:os'

const align = (n) => (n + 7) & ~7

// gzip looks for repeated bytes, and finds many more once like stands next to like: first all first bytes of
// all vertices, then all second bytes, and so on, each as the difference to the vertex before if that is
// smaller. `plain` in engine/pack.js undoes it, down to the last bit. Images are packed already.
const STRIDES = { Uint8Array: [4, 40], Uint16Array: [1, 2, 3, 6], Uint32Array: [1, 2, 4, 5, 6, 10], Float32Array: [1, 2, 4, 8] }
const UNSIGNED = { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array }
export function reshuffle(array) {
  const bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength)
  if (bytes.length < 2000 || String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF') return { bytes }
  const wide = array.BYTES_PER_ELEMENT
  const size = (b) => deflateSync(b, { level: 5 }).length
  let best = { bytes, size: size(bytes) * 0.98 }
  for (const stride of STRIDES[array.constructor.name]) {
    if (array.length % stride) continue
    for (const delta of [0, 1]) {
      const words = new UNSIGNED[wide](bytes.slice().buffer)
      if (delta) for (let i = words.length - 1; i >= stride; i--) words[i] -= words[i - stride]
      const from = new Uint8Array(words.buffer), out = new Uint8Array(from.length), row = stride * wide, rows = from.length / row
      for (let r = 0, i = 0; r < rows; r++) for (let p = 0; p < row; p++) out[p * rows + r] = from[i++]
      const now = size(out)
      if (now < best.size) best = { bytes: out, size: now, shuffle: [stride, delta] }
    }
  }
  if (best.shuffle) {
    const back = plain(best.bytes, array.constructor, best.shuffle)
    if (Buffer.compare(Buffer.from(back.buffer), Buffer.from(bytes))) throw Error('the reshuffle is not reversible')
  }
  return best
}

export function writePack(path, info, arrays) {
  const sections = {}
  const bodies = {}
  let at = 0
  for (const [name, array] of Object.entries(arrays)) {
    const { bytes, shuffle } = reshuffle(array)
    bodies[name] = bytes
    sections[name] = { type: array.constructor.name, at, length: array.length, shuffle }
    at = align(at + array.byteLength)
  }
  const head = Buffer.from(JSON.stringify({ info, sections }))
  const start = align(8 + head.length)
  const all = Buffer.alloc(start + at)
  all.write('LAKE', 0)
  all.writeUInt32LE(head.length, 4)
  head.copy(all, 8)
  for (const [name, bytes] of Object.entries(bodies)) Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).copy(all, start + sections[name].at)
  const packed = gzipSync(all, { level: 9 })
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, packed)
  return { raw: all.length, packed: packed.length }
}

// Lossy colour, lossless alpha. Colour under see-through texels is kept, because the shader filters it.
export function webp({ data, width, height }, quality = 90) {
  const base = join(tmpdir(), `lake-${process.pid}-${Math.random().toString(36).slice(2)}`)
  const head = Buffer.from(`P7\nWIDTH ${width}\nHEIGHT ${height}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`)
  writeFileSync(base + '.pam', Buffer.concat([head, Buffer.from(data.buffer, data.byteOffset, data.byteLength)]))
  execFileSync('cwebp', ['-quiet', '-q', String(quality), '-alpha_q', '100', '-exact', '-sharp_yuv', '-m', '5', base + '.pam', '-o', base + '.webp'])
  const bytes = new Uint8Array(readFileSync(base + '.webp'))
  rmSync(base + '.pam')
  rmSync(base + '.webp')
  return bytes
}

// All mips of a square image side by side: the full size on the left, the smaller ones stacked to its right.
export function mipAtlas(image, levels) {
  const { data, width, height, mips } = image
  if (width < 8) return { data, width, height }
  const wide = width + (width >> 1)
  const out = new Uint8Array(wide * height * 4)
  let y = 0
  ;[data, ...mips].slice(0, levels).forEach((texels, level) => {
    const [w, h] = [Math.max(1, width >> level), Math.max(1, height >> level)]
    const left = level ? width : 0
    for (let row = 0; row < h; row++) out.set(texels.subarray(row * w * 4, (row + 1) * w * 4), ((y + row) * wide + left) * 4)
    y = level ? y + h : 0
  })
  return { data: out, width: wide, height }
}
