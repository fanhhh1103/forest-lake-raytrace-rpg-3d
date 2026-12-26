// The water and the ground close to the hero, on a grid that moves along. Waves run over it from
// whatever moves in the water, and the ground keeps drops and footprints until they dry. See wake.wgsl.
import { bindGroup, computePipeline } from './gpu.js'
import { SIZES, WAKE_CELL, WAKE_CELLS, WAKE_MARKS } from './sizes.js'
import terrainCode from './shaders/terrain.wgsl?raw'
import wakeCode from './shaders/wake.wgsl?raw'
import worldStructs from './shaders/world.wgsl?raw'

const STEP = 1 / 120 // Fixed substeps keep the wave equation stable under uneven GPU frame times.
const MARK_FLOATS = 8
const QUIET = 6 // A float's splash lasts only a few seconds. No wading or wet ground in this scene.
const ELSEWHERE = -(2 ** 20) // cells

export class Wake {
  static async create(device) {
    const code = SIZES + worldStructs + terrainCode + wakeCode
    return new Wake(device, await computePipeline(device, code))
  }

  #marks = []
  #corner = [ELSEWHERE, ELSEWHERE] // of the grid, in cells
  #quiet = QUIET
  #elapsed = 0

  constructor(device, pipeline) {
    Object.assign(this, { device, pipeline })
    const { TEXTURE_BINDING, STORAGE_BINDING } = GPUTextureUsage
    this.textures = [0, 1].map(() =>
      device.createTexture({
        size: [WAKE_CELLS, WAKE_CELLS],
        format: 'rgba16float',
        usage: TEXTURE_BINDING | STORAGE_BINDING,
      }),
    )
    const { UNIFORM, COPY_DST } = GPUBufferUsage
    this.data = new ArrayBuffer(32 + WAKE_MARKS * MARK_FLOATS * 4)
    this.steps = [0, 1].map(() => device.createBuffer({ size: this.data.byteLength, usage: UNIFORM | COPY_DST }))
  }

  // What present.wgsl reads.
  get texture() {
    return this.textures[0]
  }

  // Its corner and width in metres, and whether there is anything to see.
  get view() {
    const isBusy = this.#quiet < QUIET
    return [...this.#corner.map((cell) => cell * WAKE_CELL), WAKE_CELL * WAKE_CELLS, isBusy ? 1 : 0]
  }

  bind({ heights }, repeat) {
    const { device, pipeline, textures } = this
    this.groups = this.steps.map((step, i) =>
      bindGroup(device, pipeline, [step, null, heights, repeat, textures[i], textures[1 - i]]),
    )
    this.groups.push(bindGroup(device, pipeline, [this.steps[1], null, heights, repeat, textures[0], textures[1]]))
  }

  // Something that happened at [x, z]: `push` is how high a body that came `from` elsewhere lifts the
  // water, `splash` a sudden blow in metres per second, `wet` what falls on dry ground, from 0 to 1.
  mark([x, z], radius, { from = [x, z], push = 0, splash = 0, wet = 0 }) {
    if (this.#marks.length < WAKE_MARKS) this.#marks.push([x, z, ...from, radius, push, splash, wet])
    this.#quiet = 0
  }

  // Moves everything on. `middle` is the place to be around.
  update(encoder, middle, seconds) {
    this.#quiet += seconds
    if (this.#quiet > QUIET) {
      this.#corner = [ELSEWHERE, ELSEWHERE]
      this.#elapsed = 0
      return
    }
    this.#elapsed += seconds
    const rounds = Math.floor(this.#elapsed / (2 * STEP))
    if (!rounds) return
    this.#elapsed -= rounds * 2 * STEP
    const before = this.#corner
    this.#corner = middle.map((metres) => Math.round(metres / WAKE_CELL) - WAKE_CELLS / 2)
    // Queue writes complete before the whole encoder runs. Never reuse a marked
    // uniform for later even steps, or a dropped frame repeats the impulse.
    this.#write(this.steps[0], before, STEP, this.#marks)
    this.#write(this.steps[1], this.#corner, STEP, [])
    const pass = encoder.beginComputePass()
    pass.setPipeline(this.pipeline)
    for (let i = 0; i < 2 * rounds; i++) {
      pass.setBindGroup(0, this.groups[i===0 ? 0 : i%2 ? 1 : 2])
      pass.dispatchWorkgroups(WAKE_CELLS / 8, WAKE_CELLS / 8)
    }
    pass.end()
    this.#marks = []
  }

  #write(buffer, before, seconds, marks) {
    new Int32Array(this.data, 0, 4).set([...this.#corner, ...before])
    const rest = new Float32Array(this.data, 16)
    rest.set([seconds, marks.length])
    marks.forEach((mark, i) => rest.set(mark, 4 + i * MARK_FLOATS))
    this.device.queue.writeBuffer(buffer, 0, this.data)
  }
}
