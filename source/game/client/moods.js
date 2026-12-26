// Sun, dusk and moon, each with the lanterns of the festival out or lit. The numbers are those of the
// first version of the lake. A change glides over a second or so and is traced live all the way.
import { skyFor } from '../../engine/sky.js'

const SECONDS = 1.35
const lamps = [[0, 0, 0], [11, 4.5, 1.35], [15, 6.35, 2.05]]
const skies = [[0.93, 4.08], [0.21, 4.19], [-0.24, 4.1]].map(([elevation, azimuth]) => skyFor({ elevation, azimuth }))
// Finer voxels bounce a little more daylight than those of the first version: this takes it back.
skies[0].exposure *= 0.87
// The second version showed its nights through a trace of daylight, which kept the forest readable. Here the
// sky and the moon give that light.
for (const [i, fill, beam] of [[1, 1.3, 1], [2, 1.9, 1.7]]) {
  for (const key of ['zenith', 'horizon']) skies[i][key] = skies[i][key].map((v) => v * fill)
  skies[i].sun = skies[i].sun.map((v) => v * beam)
}
const states = skies.map((sky, i) => ({ sky, lamp: lamps[i], glow: [1, 1.15, 1.3][i], night: i === 2 ? 1 : 0 }))
export const MOODS = ['晴日', '黄昏', '月夜']

const mix = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t)

export class Moods {
  #from = { ...states[0], feast: 0 }
  #to = { time: 0, feast: false }
  #age = 1
  #id = 0
  now = { ...states[0], feast: 0, id: 0 }

  // Returns the light of this moment.
  update(time, feast, dt) {
    if (time !== this.#to.time || feast !== this.#to.feast) {
      this.#from = this.now
      this.#to = { time, feast }
      this.#age = 0
    }
    if (this.#age >= 1) return this.now
    this.#age = Math.min(1, this.#age + dt / SECONDS)
    const t = this.#age * this.#age * (3 - 2 * this.#age)
    const { sky, lamp, glow, night } = states[time]
    const between = Object.fromEntries(Object.keys(sky).map((key) => [key, mix(this.#from.sky[key], sky[key], t)]))
    const length = Math.hypot(...between.direction)
    between.direction = between.direction.map((v) => v / length)
    this.now = { sky: between, lamp: mix(this.#from.lamp, lamp, t), glow: mix(this.#from.glow, glow, t), night: mix(this.#from.night, night, t), feast: mix(this.#from.feast, feast ? 1 : 0, t), id: ++this.#id }
    return this.now
  }

  get settled() {
    return this.#age >= 1
  }
}
