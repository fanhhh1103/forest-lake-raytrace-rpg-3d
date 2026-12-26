// Finds the chunks and plants that the camera sees and picks a level of detail for each plant. Runs every
// time the camera moves and looks at tens of thousands of plants, so it works with plain numbers.
import { CHUNK, INSTANCE_FLOATS } from './chunk.js'

const LEVELS = 4
// Screen pixels per metre from which on a level is used, finest first. Grass that is smaller than the last
// number is left to the texture of the ground.
const DETAIL = { tree: [150, 62, 24, 0], plant: [260, 105, 42, 0], grass: [230, 90, 38, 0] }
const SMALLEST = { tree: 0, plant: 9, grass: 15 }
const OVERHANG = 9 // metres a plant may reach beyond its chunk
const CLEARING = 2.4 // metres around the line from the eye to what it looks at that trees leave free

export class Plants {
  chunks = [] // that show any ground
  draws = [] // { species, level, first, count }
  total = 0
  detail = 1 // higher means finer meshes farther away

  constructor(world) {
    this.world = world
    const most = world.instanceCount
    this.ids = new Uint32Array(most) // sorted by species and level, with the fade in the top bits
    this.picked = new Uint32Array(most)
    this.kinds = new Uint16Array(most)
    this.counts = new Uint32Array(world.species.length * LEVELS)
    this.next = new Uint32Array(this.counts.length)
    world.chunks.forEach((chunk, n) => (chunk.slot = (((chunk.j % 8) + 8) % 8) * 8 + (((chunk.i % 8) + 8) % 8)))
  }

  // Tests a sphere against the four sides of the image.
  update(view) {
    const { right: r, up: u, toEye: e, eye, focal, tanX, tanY, near, distance, target } = view
    const [sideX, sideY] = [Math.hypot(1, tanX), Math.hypot(1, tanY)]
    this.counts.fill(0)
    this.chunks.length = 0
    this.total = 0
    this.wet = false
    const inView = (x, y, z, radius) => {
      const away = -(x * e[0] + y * e[1] + z * e[2])
      if (away < near - radius) return 0
      if (Math.abs(x * r[0] + y * r[1] + z * r[2]) > away * tanX + radius * sideX) return 0
      if (Math.abs(x * u[0] + y * u[1] + z * u[2]) > away * tanY + radius * sideY) return 0
      return Math.max(away, near)
    }
    for (const chunk of this.world.chunks) {
      const [x, y, z] = [(chunk.i + 0.5) * CHUNK - eye[0], (chunk.lowest + chunk.top) / 2 - eye[1], (chunk.j + 0.5) * CHUNK - eye[2]]
      const tall = (chunk.top - chunk.lowest) / 2
      if (!inView(x, y, z, Math.hypot(CHUNK * 0.71 + OVERHANG, tall))) continue
      if (inView(x, y, z, Math.hypot(CHUNK * 0.71, tall))) {
        this.chunks.push(chunk)
        this.wet ||= chunk.wet
      }
      const { instances, first: base } = chunk
      for (const { species: index, first, count } of chunk.draws) {
        const { kind, low, high, wide, solid } = this.world.species[index]
        const limits = DETAIL[kind]
        const smallest = SMALLEST[kind] / this.detail
        const middle = (low + high) / 2
        const reach = Math.hypot(wide, (high - low) / 2)
        const screens = solid && high > 1.2
        for (let k = first, at = first * INSTANCE_FLOATS; k < first + count; k++, at += INSTANCE_FLOATS) {
          const scale = instances[at + 3]
          const px = instances[at] - eye[0]
          const py = instances[at + 1] + middle * scale - eye[1]
          const pz = instances[at + 2] - eye[2]
          const away = inView(px, py, pz, reach * scale)
          if (!away) continue
          const size = (focal / away) * this.detail
          if (size < smallest) continue
          let fade = 0
          if (screens) fade = this.#fade(px, py, pz, e, distance, wide * scale, ((high - low) / 2) * scale, away)
          if (fade >= 255) continue
          let level = 0
          while (level < 3 && size < limits[level]) level++
          const key = index * LEVELS + Math.min(level, this.world.species[index].levels.length - 1)
          this.picked[this.total] = (base + k) | (fade << 24)
          this.kinds[this.total++] = key
          this.counts[key]++
        }
      }
    }
    this.draws.length = 0
    for (let key = 0, start = 0; key < this.counts.length; key++) {
      this.next[key] = start
      if (this.counts[key]) this.draws.push({ species: key >> 2, level: key & 3, first: start, count: this.counts[key] })
      start += this.counts[key]
    }
    for (let i = 0; i < this.total; i++) this.ids[this.next[this.kinds[i]]++] = this.picked[i]
  }

  // Trees between the eye and what it looks at step aside. Only the eye looks through them: their shadows
  // and mirror images stay.
  #fade(x, y, z, e, distance, wide, tall, away) {
    if (away > distance * 0.86) return 0
    // The closest point on the line of sight, at the height of the crown.
    const along = -(x * e[0] + y * e[1] + z * e[2])
    const [dx, dy, dz] = [x + e[0] * along, y + e[1] * along, z + e[2] * along]
    const room = CLEARING + distance * 0.1 * (along / distance)
    const beside = Math.hypot(dx, dz) - wide * 0.8
    const above = Math.abs(dy) - tall
    const gap = Math.max(beside, above * 0.8)
    if (gap > room) return 0
    return Math.min(255, Math.round(255 * Math.min(1, (room - gap) / (room * 0.45))))
  }
}
