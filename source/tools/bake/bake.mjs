// Prepares the forest lake once, so that a visitor only downloads it: node tools/bake/bake.mjs
//
// The recipes, the planting and the voxels are those of the engine. What used to run on the visitor's
// processor for minutes (growing trees, packing chunks, voxelising) runs here. Light is never baked.
import { readFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { generateGroundMaps, groundSettings } from 'threejs-tree-gen'
import { CHUNK, WINDOW_CHUNKS, INSTANCE_FLOATS, packChunk } from '../../engine/chunk.js'
import { makeMips } from '../../engine/mips.js'
import { BLOCK, PLANK, meshBounds, voxelize } from '../../engine/voxelize.js'
import { GROUND, LAYERS } from '../../game/scene/ground.js'
import { nearCity } from '../../game/scene/goldacre.js'
import { Planter } from '../../game/scene/planter.js'
import { REGIONS } from '../../game/scene/regions.js'
import { sushiShop } from '../../game/scene/shop.js'
import { paths } from '../../game/client/walk.js'
import { signs } from '../../game/props/signs.js'
import { readFont } from '../../game/props/letters.js'
import { SPECIES } from '../../game/scene/species.js'
import { TRODDEN, TURF, grassesOf } from '../../game/scene/turf.js'
import { boundsOf, grow, quantise } from './plants.mjs'
import { mipAtlas, webp, writePack } from './pack.mjs'

const OUT = fileURLToPath(new URL('../../public/lake/', import.meta.url)) // decoded: the path holds Chinese names
const SITE = [-471, 141]
const only = process.argv.slice(2)
const wants = (name) => !only.length || only.includes(name)
mkdirSync(OUT, { recursive: true })
const say = (name, size, more = '') => console.log(name.padEnd(18), `${(size.raw / 1048576).toFixed(1)} MB → ${(size.packed / 1048576).toFixed(2)} MB`, more)

// --- The signs ------------------------------------------------------------
const font = readFont(JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url))))
if (wants('signs')) {
  const arrays = {}
  for (const [name, { vertices, indices }] of Object.entries(signs(font))) Object.assign(arrays, { [name + 'Vertices']: new Uint8Array(vertices), [name + 'Indices']: indices })
  say('signs', writePack(`${OUT}signs.pack`, {}, arrays))
}
if (only.join() === 'signs') process.exit()

const { plants, grass } = REGIONS.stillmere
const names = [...new Set([...plants.map(({ species }) => species), ...grassesOf(grass.open), ...grassesOf(grass.wood), TRODDEN, 'ladyfern'])]

// --- Bricks: one store for all, with final addresses ------------------------
const DIRECTORY_STEP = 8
const bricks = []
let planks = 0
let steps = 0
function store(name, brick) {
  const entries = new Uint32Array(Math.ceil(brick.directory.length / DIRECTORY_STEP) * DIRECTORY_STEP)
  entries.set(brick.directory.map((entry) => (entry >= 2 ** 31 ? entry + planks * PLANK : entry)))
  const record = { min: brick.min, voxel: brick.voxel, size: brick.size, filled: brick.filled, directory: steps }
  bricks.push({ name, voxels: brick.voxels, entries })
  planks += brick.voxels.length / (PLANK * BLOCK ** 3)
  steps += entries.length / DIRECTORY_STEP
  return record
}

// --- Plants ---------------------------------------------------------------
const known = new Map()
const flora = []
names.forEach((name, index) => {
  const started = performance.now()
  const { kind, materials, levels, brick } = grow(name)
  const bounds = boundsOf(levels)
  known.set(name, { index, brick: brick ? store(name, brick) : undefined })
  const arrays = {}
  const info = { name, index, kind, solid: !!brick, ...bounds, materials: [], levels: [] }
  materials.forEach(({ leaf, albedo, normal }, m) => {
    const textured = albedo.width >= 8
    info.materials.push({ leaf, textured, size: albedo.width, levels: albedo.mips.length + 1 })
    if (!textured || !wants(name)) return
    arrays[`albedo${m}`] = webp(mipAtlas(albedo, 11), 88)
    const flat = normal.width >= 8 ? normal : { data: new Uint8Array(64 * 64 * 4).map((_, i) => [128, 128, 255, 255][i & 3]), width: 64, height: 64, mips: makeMips({ data: new Uint8Array(64 * 64 * 4).map((_, i) => [128, 128, 255, 255][i & 3]), width: 64, height: 64 }) }
    info.materials[m].normalSize = flat.width
    info.materials[m].normalLevels = flat.mips.length + 1
    arrays[`normal${m}`] = webp(mipAtlas(flat, 11), 88)
  })
  levels.forEach((meshes, l) => {
    // A level may have lost a part, or keep them in another order.
    info.levels.push(meshes.map((mesh, k) => {
      const m = Math.max(0, materials.findIndex(({ leaf }) => leaf === mesh.leaf))
      const packed = quantise(mesh, bounds.reach)
      arrays[`v${l}_${k}`] = packed.words
      arrays[`i${l}_${k}`] = packed.count > 65535 ? mesh.index : Uint16Array.from(mesh.index)
      return { material: m, triangles: mesh.index.length / 3, uvReach: packed.uvReach, tone: packed.tone }
    }))
  })
  flora.push(info)
  if (!wants(name)) return
  const size = writePack(`${OUT}${name}.pack`, info, arrays)
  say(name, size, `${info.levels.map((level) => level.reduce((sum, { triangles }) => sum + triangles, 0)).join(' / ')} tris, ${Math.round(performance.now() - started)} ms`)
})

// --- Soils: only those that lie in the window -----------------------------
const planter = new Planter()
const origin = SITE.map((metres) => Math.round(metres / CHUNK) - WINDOW_CHUNKS / 2)
const cells = Array.from({ length: WINDOW_CHUNKS ** 2 }, (_, k) => [origin[0] + (k % WINDOW_CHUNKS), origin[1] + Math.floor(k / WINDOW_CHUNKS)])
const texels = cells.map(([i, j]) => planter.patch(i, j).texels())
const heaviest = new Float64Array(LAYERS.length)
for (const { soil } of texels) {
  const count = soil.length / 8
  for (let k = 0; k < count; k++)
    for (let layer = 0; layer < LAYERS.length; layer++)
      heaviest[layer] = Math.max(heaviest[layer], soil[(layer >> 2) * count * 4 + k * 4 + (layer & 3)])
}
const layers = LAYERS.map((name, i) => [name, i]).filter(([, i]) => heaviest[i] > 3)
console.log('soils in the window:', layers.map(([name]) => name).join(', '))
if (layers.length > 4) throw Error('more than four soils, terrain needs a second image')
if (wants('ground')) {
  const arrays = {}
  layers.forEach(([name], i) => {
    const maps = generateGroundMaps(groundSettings(GROUND[name]), 1024)
    const [albedo, normal, orm] = [maps.albedo, maps.normal, maps.orm].map((map) => map.image.data)
    // Relief sharpens the blend between layers. It travels in an image of its own.
    const relief = new Uint8Array(1024 * 1024 * 4)
    for (let k = 0; k < relief.length; k += 4) { relief[k] = relief[k + 1] = relief[k + 2] = orm[k]; relief[k + 3] = 255; albedo[k + 3] = 255 }
    arrays[`albedo${i}`] = webp({ data: albedo, width: 1024, height: 1024 }, 90)
    arrays[`normal${i}`] = webp({ data: normal, width: 1024, height: 1024 }, 90)
    arrays[`relief${i}`] = webp({ data: relief, width: 1024, height: 1024 }, 85)
  })
  say('ground', writePack(`${OUT}ground.pack`, { layers: layers.map(([name]) => name), size: 1024 }, arrays))
}

// --- The town -------------------------------------------------------------
const { mesh, pieces } = sushiShop(font)
const architecture = []
function townBrick({ vertices, indices }, name) {
  const count = vertices.byteLength / 40
  const floats = new Float32Array(vertices)
  const shorts = new Uint16Array(vertices)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  for (let i = 0; i < count; i++)
    for (let c = 0; c < 3; c++) {
      positions[i * 3 + c] = floats[i * 10 + c]
      colors[i * 3 + c] = shorts[i * 20 + 8 + c] / 65535
    }
  const albedo = { data: new Uint8Array(4).fill(255), width: 1, height: 1 }
  const finish = (i) => floats[indices[i] * 10 + 6]
  // Lamps glow in mirror images as well: their voxels carry a mark of their own.
  const glow = { 10: 254, 11: 255 }
  const split = new Map()
  for (let t = 0; t < indices.length; t += 3) {
    const mark = glow[finish(t)] ?? 0
    if (!split.has(mark)) split.set(mark, [])
    split.get(mark).push(indices[t], indices[t + 1], indices[t + 2])
  }
  const parts = [...split].map(([mark, index]) => ({ positions, colors, index: Uint32Array.from(index), uvs: new Float32Array(count * 2), albedo, glow: mark }))
  const { min, max } = meshBounds(parts)
  const longest = Math.max(...max.map((v, i) => v - min[i]))
  // Four to six centimetres, instead of the nineteen that one brick for everything allowed.
  const brick = voxelize(parts, { min, max }, Math.min(240, longest / 0.042))
  console.log('  brick', name.padEnd(9), `${(brick.voxel * 100).toFixed(1)} cm`, brick.size.join('×'), 'blocks,', brick.filled.length / 3, 'filled')
  return brick
}
for (const [name, piece] of Object.entries(pieces)) {
  const brick = store(name, townBrick(piece, name))
  architecture.push({ species: { brick }, x: SITE[0], y: 10.45, z: SITE[1], scale: 1, heading: 5 })
}
if (wants('town')) say('town', writePack(`${OUT}town.pack`, {}, { vertices: new Uint8Array(mesh.vertices), indices: mesh.indices }), `${mesh.indices.length / 3} tris`)

// Nothing grows through the planks. The rectangles are where one can walk, with a hand's breadth around.
const onPlanks = ({ x, z }) => {
  const [dx, dz] = [x - SITE[0], z - SITE[1]]
  const [u, v] = [(dz - dx) * Math.SQRT1_2, (-dx - dz) * Math.SQRT1_2]
  return (Math.abs(u) < 4.4 && v > -3 && v < 3.6) || paths.some(([left, right, back, front]) => u > left - 0.45 && u < right + 0.45 && v > back - 0.45 && v < front + 0.45)
}

// --- Chunks ---------------------------------------------------------------
if (wants('land')) {
  const grown = (list) => list.flatMap((plant) => (known.has(plant.species) && !onPlanks(plant) ? { ...plant, species: known.get(plant.species) } : []))
  const info = []
  const lists = { heights: [], soil: [], instances: [], parts: [], cells: [] }
  const tally = new Map()
  cells.forEach(([i, j], at) => {
    const patch = planter.patch(i, j)
    const own = grown(planter.plants(i, j))
    const around = grown(planter.around(i, j))
    if (nearCity(i, j))
      around.push(...architecture.filter(({ x, z }) => Math.abs(x - (i + 0.5) * CHUNK) < CHUNK && Math.abs(z - (j + 0.5) * CHUNK) < CHUNK))
    const chunk = packChunk({ ...texels[at], corner: [i * CHUNK, j * CHUNK], heightAt: (x, z) => patch.heightAt(x, z), plants: own, around })
    // Four soils fit into one image.
    const count = chunk.soil.length / 8
    const soil = new Uint8Array(count * 4)
    for (let k = 0; k < count; k++)
      layers.forEach(([, layer], to) => (soil[k * 4 + to] = chunk.soil[(layer >> 2) * count * 4 + k * 4 + (layer & 3)]))
    info.push({
      i, j, draws: chunk.draws, lowest: chunk.lowest, top: chunk.top, wet: chunk.wet, steepest: chunk.steepest,
      instances: chunk.instances.length / INSTANCE_FLOATS, parts: chunk.parts.length / 8,
    })
    for (const { species, count: n } of chunk.draws) tally.set(names[species], (tally.get(names[species]) ?? 0) + n)
    lists.heights.push(chunk.heights)
    lists.soil.push(soil)
    lists.instances.push(chunk.instances)
    lists.parts.push(chunk.parts)
    lists.cells.push(chunk.cells)
  })
  const join = (list) => {
    const out = new list[0].constructor(list.reduce((sum, { length }) => sum + length, 0))
    let at = 0
    for (const part of list) { out.set(part, at); at += part.length }
    return out
  }
  console.log([...tally].map(([name, n]) => `${name} ${n}`).join(', '))
  say('land', writePack(`${OUT}land.pack`, { origin, chunks: info, flora }, Object.fromEntries(Object.entries(lists).map(([name, list]) => [name, join(list)]))))
}
if (wants('bricks')) {
  const voxels = new Uint32Array(bricks.reduce((sum, brick) => sum + brick.voxels.length, 0))
  const entries = new Uint32Array(bricks.reduce((sum, brick) => sum + brick.entries.length, 0))
  let [v, e] = [0, 0]
  for (const brick of bricks) { voxels.set(brick.voxels, v); entries.set(brick.entries, e); v += brick.voxels.length; e += brick.entries.length }
  say('bricks', writePack(`${OUT}bricks.pack`, { planks }, { voxels, entries }), `${bricks.length} bricks`)
}

// Run crew.mjs and then repack.mjs next: it writes game/assets/lake.json, the sizes for the loading bar.
