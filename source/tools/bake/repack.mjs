// Writes the finished packs of public/lake anew with today's packing, and proves that every number survived.
import { gunzipSync } from 'node:zlib'
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { plain } from '../../engine/pack.js'
import { writePack } from './pack.mjs'

const DIR = fileURLToPath(new URL('../../public/lake/', import.meta.url))
const TYPES = { Uint8Array, Uint16Array, Uint32Array, Float32Array }
const read = (file) => {
  const all = new Uint8Array(gunzipSync(readFileSync(file))), head = new DataView(all.buffer, all.byteOffset).getUint32(4, true)
  const { info, sections } = JSON.parse(new TextDecoder().decode(all.subarray(8, 8 + head))), start = (8 + head + 7) & ~7
  return { info, arrays: Object.fromEntries(Object.entries(sections).map(([name, { type, at, length, shuffle }]) => {
    const Type = TYPES[type], bytes = all.slice(start + at, start + at + length * Type.BYTES_PER_ELEMENT)
    return [name, shuffle ? plain(bytes, Type, shuffle) : new Type(bytes.buffer)]
  })) }
}
const files = readdirSync(DIR).filter((f) => f.endsWith('.pack'))
const only = process.argv.slice(2)
let before = 0, after = 0
for (const f of files) {
  if (only.length && !only.includes(f.slice(0, -5))) continue
  const old = read(DIR + f)
  before += statSync(DIR + f).size
  if (!f.startsWith('crew-')) writePack(DIR + f, old.info, old.arrays)
  after += statSync(DIR + f).size
  const now = read(DIR + f)
  if (JSON.stringify(now.info) !== JSON.stringify(old.info)) throw Error(f + ': header differs')
  for (const [name, a] of Object.entries(old.arrays)) if (now.arrays[name].constructor !== a.constructor || Buffer.compare(Buffer.from(a.buffer), Buffer.from(now.arrays[name].buffer))) throw Error(`${f} ${name} differs`)
}
// The loading bar counts real bytes: every pack, and the pictures of the five.
const CREW = fileURLToPath(new URL('../../game/assets/crew/', import.meta.url))
const sizes = Object.fromEntries(files.sort().map((f) => [f.slice(0, -5), statSync(DIR + f).size]))
sizes.pictures = readdirSync(CREW).filter((f) => f.endsWith('.jpg')).reduce((sum, f) => sum + statSync(CREW + f).size, 0)
writeFileSync(fileURLToPath(new URL('../../game/assets/lake.json', import.meta.url)), JSON.stringify(sizes, null, 1) + '\n')
console.log(`${files.length} files, ${(before / 1e6).toFixed(2)} MB → ${(after / 1e6).toFixed(2)} MB, every number identical`)
