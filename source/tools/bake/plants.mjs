// Grows the same TreeGen recipes as content/treegen.worker.js, once and ahead of time. Primary rays see
// the real mesh from any side, at a few levels of detail. All other rays keep the voxel brick.
import { createTree, createMeshLOD, createGrassTile } from 'threejs-tree-gen'
import { MeshoptSimplifier } from './node_modules/meshoptimizer/index.js'
import { makeMips } from '../../engine/mips.js'
import { meshBounds, voxelize } from '../../engine/voxelize.js'
import { SPECIES } from '../../game/scene/species.js'
import { TURF } from '../../game/scene/turf.js'

const MAX_DETAIL = { detail: 'closeup', curveRes: 2, ringRes: 2, resolution: 1024, barkResolution: 1024 }
const CAVITY = 0.6 // as in capture.wgsl
await MeshoptSimplifier.ready

const plain = (...rgba) => ({ data: Uint8Array.from(rgba), width: 1, height: 1, mips: [] })
function image(texture, fallback) {
  if (!texture) return fallback
  const { data, width, height } = texture.image
  const mips = texture.mipmaps.slice(1).map((mip) => mip.data)
  return { data, width, height, mips: makeMips({ data, width, height, mips }) }
}
function part(geometry, leaf, maps = {}) {
  const { position, normal, uv, color } = geometry.attributes
  return {
    leaf,
    positions: position.array, normals: normal.array, uvs: uv.array, colors: color.array,
    index: Uint32Array.from(geometry.index.array),
    albedo: image(maps.albedo, plain(255, 255, 255, 255)),
    normal: image(maps.normal, plain(128, 128, 255, 255)),
    orm: image(maps.orm, plain(255, 220, 0, 255)),
  }
}

// The cards had crevices painted into the colour. Here that goes into the texture itself.
function darken(albedo, orm) {
  if (orm.width < 8) return albedo
  const toLinear = Float32Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4))
  const toByte = (x) => Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055))
  const shade = (texels, width, holes, holeWidth) => {
    const out = new Uint8Array(texels)
    const step = holeWidth / width
    const height = texels.length / 4 / width
    for (let y = 0, i = 0; y < height; y++)
      for (let x = 0; x < width; x++, i += 4) {
        const at = 4 * (Math.min(holeWidth - 1, Math.floor(y * step)) * holeWidth + Math.min(holeWidth - 1, Math.floor(x * step)))
        const keep = 1 + (holes[at] / 255 - 1) * CAVITY
        for (let c = 0; c < 3; c++) out[i + c] = toByte(toLinear[texels[i + c]] * keep)
      }
    return out
  }
  const holesAt = (level) => {
    const size = albedo.width >> level
    if (size >= orm.width) return [orm.data, orm.width]
    const skip = Math.round(Math.log2(orm.width / size))
    return [orm.mips[skip - 1], orm.width >> skip]
  }
  return {
    ...albedo,
    data: shade(albedo.data, albedo.width, ...holesAt(0)),
    mips: albedo.mips.map((texels, i) => shade(texels, Math.max(1, albedo.width >> (i + 1)), ...holesAt(i + 1))),
  }
}

// Fewer triangles for plants that TreeGen cannot thin out itself.
function simplify(mesh, share, error) {
  const target = Math.max(3, Math.floor((mesh.index.length * share) / 3) * 3)
  const [index] = MeshoptSimplifier.simplifyWithAttributes(mesh.index, mesh.positions, 3, mesh.normals, 3, [0.15, 0.15, 0.15], null, target, error, [])
  return compact({ ...mesh, index })
}
function compact(mesh) {
  const place = new Int32Array(mesh.positions.length / 3).fill(-1)
  const kept = []
  const index = Uint32Array.from(mesh.index, (i) => (place[i] < 0 ? ((place[i] = kept.length), kept.push(i), place[i]) : place[i]))
  const pick = (array, size) => {
    const out = new Float32Array(kept.length * size)
    kept.forEach((from, to) => { for (let k = 0; k < size; k++) out[to * size + k] = array[from * size + k] })
    return out
  }
  return { ...mesh, index, positions: pick(mesh.positions, 3), normals: pick(mesh.normals, 3), uvs: pick(mesh.uvs, 2), colors: pick(mesh.colors, 3) }
}

// --- Grass ----------------------------------------------------------------
// TreeGen folds every blade along seven rows of three. Farther away fewer, wider and flatter blades
// cover the same ground.
const ROWS = 7
const STEM = 19
const TURF_LEVELS = [
  { share: 1, wide: 1, rows: [0, 1, 3, 6] },
  { share: 0.4, wide: 2, rows: [0, 2, 6] },
  { share: 0.15, wide: 4, rows: [0, 2, 6] },
  { share: 0.05, wide: 8.5, rows: [1, 6] },
]
function stemsOf(tile, radius) {
  const { positions, uvs } = tile
  const stems = positions.length / 3 / STEM
  if (!Number.isInteger(stems)) throw Error('unexpected grass layout')
  const kept = []
  let blade = 0
  // The rim of a tile thins out as in roundTile, so that overlapping tiles show no square edges.
  for (let s = 0; s < stems; s++) {
    const i = s * STEM
    if (uvs[i * 2 + 1] !== 0) throw Error('unexpected grass layout')
    const distance = Math.hypot(positions[i * 3], positions[i * 3 + 2]) / radius
    if (distance < 0.55 + 0.45 * ((++blade * 0.6180339887) % 1)) kept.push(i)
  }
  // Shuffled, so that the first ones of the list are spread evenly.
  let state = 48271
  for (let i = kept.length - 1; i > 0; i--) {
    state = (state * 48271) % 2147483647
    const j = state % (i + 1)
    ;[kept[i], kept[j]] = [kept[j], kept[i]]
  }
  return kept
}
function turfMesh(tile, stems, { share, wide, rows }) {
  const out = { positions: [], normals: [], uvs: [], colors: [], index: [] }
  const { positions: p, normals: n, colors: c } = tile
  const count = Math.ceil(stems.length * share)
  for (let s = 0; s < count; s++) {
    const first = stems[s]
    const base = out.positions.length / 3
    rows.forEach((row, r) => {
      const tip = row === ROWS - 1
      const middle = first + row * 3 + (tip ? 0 : 1)
      for (const col of tip ? [0] : [0, 2]) {
        const v = first + row * 3 + col
        for (let k = 0; k < 3; k++) out.positions.push(k === 1 && r === 0 ? 0 : p[middle * 3 + k] + (p[v * 3 + k] - p[middle * 3 + k]) * wide)
        for (let k = 0; k < 3; k++) out.normals.push(n[v * 3 + k])
        for (let k = 0; k < 3; k++) out.colors.push(c[v * 3 + k])
        out.uvs.push(0.5, 0.5)
      }
    })
    for (let r = 0; r < rows.length - 1; r++) {
      const a = base + r * 2
      if (r === rows.length - 2) out.index.push(a, a + 1, a + 2)
      else out.index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  return {
    leaf: true,
    positions: Float32Array.from(out.positions), normals: Float32Array.from(out.normals), uvs: Float32Array.from(out.uvs),
    colors: Float32Array.from(out.colors), index: Uint32Array.from(out.index),
  }
}

// --- Species --------------------------------------------------------------

const TREE_LEVELS = [0.5, 0.2, 0.07, 0.018]
const BUSH_LEVELS = [0.999, 0.4, 0.13, 0.035]
const PLANT_LEVELS = [[1, 0], [0.3, 0.02], [0.09, 0.06], [0.014, 0.35]]

// Returns { materials, levels, brick }. A level lists one mesh for each material.
export function grow(name) {
  const { kind, recipe, light } = SPECIES[name] ?? TURF[name]
  if (kind === 'grass') {
    const settings = { quality: 'high', size: 3, ...recipe }
    const blades = createGrassTile(settings, 64).children.find((mesh) => mesh.name === 'Grass')
    const tile = part(blades.geometry, true)
    const stems = stemsOf(tile, settings.size / 2)
    return {
      kind, materials: [{ leaf: true, albedo: tile.albedo, normal: tile.normal }],
      levels: TURF_LEVELS.map((level) => [turfMesh(tile, stems, level)]), brick: null,
    }
  }
  const tree = createTree(kind === 'tree' ? { ...MAX_DETAIL, ...recipe } : { detail: 'closeup', resolution: 1024, ...recipe })
  const scenery = tree.parameters.asset === 'nature'
  const partsOf = (group) =>
    group.children.filter((mesh) => mesh.geometry.index.count).map((mesh) => part(mesh.geometry, mesh.name === 'leaf' && !scenery, tree.maps[mesh.name]))
  const parts = partsOf(tree)
  const bare = parts.map((mesh) => ({ ...mesh, albedo: mesh.albedo }))
  const brick = light ? null : voxelize(bare, meshBounds(bare))
  const materials = parts.map(({ leaf, albedo, normal, orm }) => ({ leaf, albedo: darken(albedo, orm), normal }))
  const thinned = (share) => partsOf(createMeshLOD(tree, share))
  let levels
  if (kind === 'tree') levels = TREE_LEVELS.map(thinned)
  else if (['hazel', 'lily', 'boulder'].includes(name)) levels = BUSH_LEVELS.map((share) => (share > 0.99 ? parts : thinned(share)))
  else levels = PLANT_LEVELS.map(([share, error]) => (share === 1 ? parts : parts.map((mesh) => simplify(mesh, share, error))))
  return { kind, materials, levels, brick }
}

// --- Packing --------------------------------------------------------------

export function boundsOf(levels) {
  let radius = 0 // around the middle of the trunk's axis
  let low = Infinity
  let high = -Infinity
  let wide = 0
  for (const { positions: p } of levels[0])
    for (let i = 0; i < p.length; i += 3) {
      wide = Math.max(wide, Math.hypot(p[i], p[i + 2]))
      low = Math.min(low, p[i + 1])
      high = Math.max(high, p[i + 1])
      radius = Math.max(radius, Math.abs(p[i]), Math.abs(p[i + 1]), Math.abs(p[i + 2]))
    }
  return { reach: radius, wide, low, high }
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const VERTEX_WORDS = 5
export function quantise(mesh, reach) {
  const count = mesh.positions.length / 3
  const words = new Uint32Array(count * VERTEX_WORDS)
  const shorts = new Int16Array(words.buffer)
  const signed = new Int8Array(words.buffer)
  const bytes = new Uint8Array(words.buffer)
  const uvReach = mesh.uvs.reduce((most, v) => Math.max(most, Math.abs(v)), 1)
  const tone = mesh.colors.reduce((most, v) => Math.max(most, v), 1)
  for (let i = 0; i < count; i++) {
    const at = i * VERTEX_WORDS
    for (let k = 0; k < 3; k++) {
      shorts[at * 2 + k] = Math.round(clamp(mesh.positions[i * 3 + k] / reach, -1, 1) * 32767)
      signed[at * 4 + 8 + k] = Math.round(clamp(mesh.normals[i * 3 + k], -1, 1) * 127)
      bytes[at * 4 + 16 + k] = Math.round(Math.sqrt(clamp(mesh.colors[i * 3 + k] / tone, 0, 1)) * 255)
    }
    for (let k = 0; k < 2; k++) shorts[at * 2 + 6 + k] = Math.round((mesh.uvs[i * 2 + k] / uvReach) * 32767)
  }
  return { words, uvReach, tone, count }
}
