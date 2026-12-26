// Keeps of the five girls only what the lake shows: the mesh as the GPU wants it, the bones, and the five
// motions that are played. The pictures inside the .glb files are not needed, crew.js has its own.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { loadModel } from '../../engine/model.js'
import { writePack } from './pack.mjs'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
globalThis.fetch = async (file) => { const b = readFileSync(file); return { ok: true, arrayBuffer: async () => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) } }
const PLAYED = ['idle', 'work', 'wave', 'talk', 'salute']
for (const id of ['feiyu', 'hakimi', 'xiaoke', 'bailong', 'grok']) {
  const { skeleton, meshes: { ChibiMesh } } = await loadModel(path(`../../game/assets/crew/${id}.glb`))
  const keys = []
  const keep = (values) => { const from = keys.length; for (const v of values) keys.push(v); return [from, keys.length] }
  const clips = PLAYED.map((name) => ({ name, seconds: skeleton.clips[name].seconds, tracks: skeleton.clips[name].tracks.map(({ joint, path, times, values }) => ({ joint, path, times: keep(times), values: keep(values) })) }))
  const { names, parents, rest, unbind } = skeleton
  const { raw, packed } = writePack(path(`../../public/lake/crew-${id}.pack`), { names, parents, clips }, {
    vertices: new Uint8Array(ChibiMesh.vertices), indices: ChibiMesh.indices, restTranslation: rest.translation, restRotation: rest.rotation, unbind, keys: Float32Array.from(keys),
  })
  console.log(id.padEnd(10), `${(raw / 1048576).toFixed(2)} MB → ${(packed / 1048576).toFixed(2)} MB`)
}
