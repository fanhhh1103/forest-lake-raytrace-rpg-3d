// The public face of the engine: load a world, then move the camera, the light and the crowd.
import { requestGPU } from './gpu.js'
import { Lens } from './lens.js'
import { Renderer } from './renderer.js'
import { CACHE_SLICES } from './sizes.js'
import { skyFor } from './sky.js'
import { World } from './world.js'

const MOST_FRAMES = 256 // samples after which a pixel rests. Keep in step with view.wgsl
const CHANGING_FRAMES = 12 // history kept while the light changes
const MOVING_FRAMES = 14 // history kept while the camera moves

export class Engine {
  lens = new Lens()
  mood = { sky: skyFor({ elevation: 0.93, azimuth: 4.08 }), lamp: [0, 0, 0], feast: 0, glow: 1, id: 0 }
  lamps = [] // { position, power, radius, feast }
  feet = [] // [x, y, z, how far it darkens the ground]
  fires = [] // { x, y, z, strength } at ground level
  marker = null // { position: [x, z], radius, strength }: a ring on the ground, in metres
  haze = [60, 0.0045] // metres where it starts, and its density
  middle = [0, 0] // where water is stirred
  lakeLevel = 0
  debugView = 0
  settle = 128 // frames after which a still image is finished
  scale = 1 // of the traced image against the canvas
  size = null // of the canvas in pixels, or what the page gives it
  #picture = ''
  #light = ''
  #sincePicture = 0
  #sinceLight = 0

  static async create(canvas) {
    return new Engine(await requestGPU(), canvas)
  }

  constructor(device, canvas) {
    this.device = device
    this.canvas = canvas
    this.renderer = new Renderer(device, canvas)
    this.world = new World(device)
  }

  get crowd() {
    return this.renderer.crowd
  }

  get canvasSize() {
    if (this.size) return this.size
    const { canvas } = this
    const ratio = Math.min(window.devicePixelRatio, 1920 / canvas.clientWidth, 1200 / canvas.clientHeight)
    return [canvas.clientWidth, canvas.clientHeight].map((length) => Math.max(2, Math.round(length * ratio)))
  }

  // Returns false once the light is finished. Water, foliage and the crowd keep moving.
  render(time = performance.now() / 1000) {
    const { renderer, lens, mood } = this
    const screen = this.canvasSize
    const size = screen.map((length) => 2 * Math.round((length * this.scale) / 2))
    renderer.resize(size, screen)
    const view = lens.project(...size)
    const picture = [...view.eye, ...view.toEye, view.focal, ...size, renderer.plants.detail, this.debugView].join()
    const light = [mood.id, mood.feast, ...mood.lamp, ...mood.sky.direction].join()
    const still = picture === this.#picture
    this.#sincePicture = still ? this.#sincePicture + 1 : 0
    this.#sinceLight = light === this.#light ? this.#sinceLight + 1 : 0
    this.#picture = picture
    this.#light = light
    const finished = this.samples > this.settle
    renderer.render(view, {
      time, finished, mood, lamps: this.lamps, feet: this.feet, fires: this.fires, marker: this.marker, haze: this.haze,
      lakeLevel: this.lakeLevel, middle: this.middle, debugView: this.debugView,
      // A plain average would hold on to light from before a change. This weighs fresh samples twice as
      // much, so old light fades with the square of time.
      historyLimit: Math.min(still ? MOST_FRAMES : MOVING_FRAMES, Math.max(CHANGING_FRAMES, this.#sinceLight / 2)),
      cacheRefreshes: Math.floor(this.#sinceLight / CACHE_SLICES),
    })
    return !finished
  }

  // Samples in the oldest pixels on screen. They cannot be finished before the light has settled.
  get samples() {
    return Math.min(this.#sincePicture, this.#sinceLight / 1.5) + 1
  }

  // World position under a canvas point in CSS pixels, found by walking along the view ray.
  pick(x, y) {
    const { canvas, lens, world } = this
    const view = lens.project(canvas.clientWidth, canvas.clientHeight)
    const [a, b] = [(x - canvas.clientWidth / 2) / view.focal, (canvas.clientHeight / 2 - y) / view.focal]
    const ray = [0, 1, 2].map((i) => view.right[i] * a + view.up[i] * b - view.toEye[i])
    const at = (t) => view.eye.map((value, i) => value + ray[i] * t)
    const above = (t) => {
      const [px, py, pz] = at(t)
      return py > world.height(px, pz)
    }
    let t = view.near
    while (t < 220 && above(t)) t += 0.35
    for (let step = 0.175; step > 0.004; step /= 2) t += above(t - step) ? 0 : -step
    return at(t)
  }

  get stats() {
    const { renderer } = this
    return {
      gpuMilliseconds: renderer.timer.milliseconds,
      samples: Math.floor(this.samples),
      plants: renderer.plants.total,
      triangles: Math.round(renderer.triangles),
      size: renderer.size,
      meshBytes: this.world.meshBytes,
      textureBytes: this.world.textureBytes,
      brickBytes: this.world.brickBytes,
    }
  }
}
