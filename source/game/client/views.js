// Four views that follow the play, with free orbit on top: Q and E or the right mouse button turn all the
// way round, the wheel moves in and out. Everything happens in metres in front of the shop.
import { bridgeHeight, site } from '../scene/lakeside.js'

export const VIEWS = ['低斜角影院', '钓鱼特写', '环湖跟拍', '森林湖全景']
const TURN = Math.PI * 1.25
const DEGREE = Math.PI / 180
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)

// The walls, then the roof with its eaves.
const inShop = ([x, y, z], spare = 0) => (Math.abs(x) < 3.9 + spare && z > -2.8 && z < 2.6 + spare && y < 3.7) || (Math.abs(x) < 4.6 + spare && z > -3.4 && z < 3.4 + spare && y > 2.4 - spare * 0.4 && y < 6.6)
// Nothing solid the eye should end up in: ground, water, decks and the bridge.
const lowest = (x, z) => (Math.abs(z - 21.6) < 1.7 && Math.abs(x) < 5.4 ? bridgeHeight(x) + 1.35 : 0.42)

export class Views {
  mode = 0
  turn = 0 // what the player added to the view: a turn, a tilt and a zoom
  tilt = 0
  zoom = 1
  now = null
  constructor(lens) {
    this.lens = lens
  }

  set(mode) {
    this.mode = (mode + VIEWS.length) % VIEWS.length
    this.turn = this.tilt = 0
    this.zoom = 1
  }

  next() {
    this.set(this.mode + 1)
  }

  orbit(dx, dy) {
    this.turn = wrap(this.turn - dx)
    this.tilt = clamp(this.tilt + dy, -1, 1)
  }

  // `shot` tells what is going on: { place, heading, target, phase, tour, aspect }.
  wanted({ place, heading, target, phase, leaping, caught, reach = 0 }) {
    const [x, y, z] = place
    const fishing = leaping || ['cast', 'wait', 'bite', 'reel'].includes(phase)
    const ahead = [Math.sin(heading), 0, Math.cos(heading)]
    const cast = target ? Math.atan2(target[0] - x, target[1] - z) : heading
    const goal = target ? [target[0], -0.95, target[1]] : [x + ahead[0] * 3, -0.95, z + ahead[2] * 3]
    if (this.mode === 0) {
      // The shop, its curtain and lanterns, the lake that mirrors them, and her face in front.
      if (phase === 'sell') return { yaw: 0.24, pitch: 24 * DEGREE, distance: 12.5, fov: 36 * DEGREE, focus: [x * 0.6 + 0.9, 1.75, z * 0.4 + 2.6] }
      if (phase === 'catch' && !leaping) return { yaw: 0.36, pitch: 25 * DEGREE, distance: 10.5, fov: 36 * DEGREE, focus: [x, y + 1.5, z + 0.4] }
      const focus = mix([x * 0.5, 1.05, 6.3], [x, y + 0.9, z], fishing ? 0.42 : 0.4)
      return { yaw: 0.36, pitch: 34 * DEGREE, distance: fishing ? 17.5 : 19, fov: 36 * DEGREE, focus }
    }
    if (this.mode === 1) {
      // Clawd is in her right hand: from here his board, his body and her grip are all in the image.
      if (phase === 'catch' && !leaping && caught === 4) return { yaw: heading + 0.22, pitch: 12 * DEGREE, distance: 4.6, fov: 38 * DEGREE, focus: [x + ahead[0] * 0.4 - ahead[2] * 0.28, y + 1.0, z + ahead[2] * 0.4 + ahead[0] * 0.28] }
      if (phase === 'catch' && !leaping) return { yaw: heading + 0.3, pitch: 11 * DEGREE, distance: 5.6, fov: 38 * DEGREE, focus: [x + ahead[0] * 0.4, y + 1.2, z + ahead[2] * 0.4] }
      if (phase === 'sell') return { yaw: 0.45, pitch: 13 * DEGREE, distance: 7, fov: 40 * DEGREE, focus: [x * 0.7, 1.35, z] }
      if (fishing) {
        // From the side of the water, so that her face, the bend of the rod and the float share the image.
        const side = target[0] > 0.5 ? -1 : 1
        return { yaw: cast + side * 1.02, pitch: 16 * DEGREE, distance: 7.6, fov: 42 * DEGREE, focus: mix([x, y + (leaping ? 1.7 : 1.05), z], goal, leaping ? 0.3 : 0.46) }
      }
      return { yaw: heading + 0.5, pitch: 12 * DEGREE, distance: 5.4, fov: 38 * DEGREE, focus: [x, y + 1.15, z] }
    }
    if (this.mode === 2) {
      const pitch = (fishing ? 21 : 19) * DEGREE
      return { yaw: heading + Math.PI + (fishing ? 0.42 : 0), pitch, distance: fishing ? 7 : 7.6 + reach, fov: 46 * DEGREE, focus: [x + ahead[0] * 1.1, y + 1.45, z + ahead[2] * 1.1], slow: true }
    }
    return { yaw: 0.3, pitch: 46 * DEGREE, distance: 58, fov: 34 * DEGREE, focus: [x * 0.12, 0, 11.4 + (z - 11.4) * 0.12] }
  }

  // Keeps the eye out of walls and planks. It swings round the shop first and comes closer last.
  #clear(want) {
    const eye = (yaw, pitch, distance) => [
      want.focus[0] + Math.sin(yaw) * Math.cos(pitch) * distance, want.focus[1] + Math.sin(pitch) * distance, want.focus[2] + Math.cos(yaw) * Math.cos(pitch) * distance,
    ]
    const free = (yaw, pitch) => {
      for (let s = 0.8; s <= want.distance; s += 0.4) if (inShop(eye(yaw, pitch, s))) return false
      return !inShop(eye(yaw, pitch, want.distance), want.slow ? 2.2 : 0.8)
    }
    if (!free(want.yaw, want.pitch)) {
      let found = false
      if (!this.turn) for (const d of [0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4, 1.75, -1.75]) if (free(want.yaw + d, want.pitch)) { want.yaw += d; found = true; break }
      for (let pitch = want.pitch; !found && pitch < 1.2; pitch += 0.05) if (free(want.yaw, pitch)) { want.pitch = pitch; found = true }
      // Right under the eaves only a look over the ridge is left.
      for (let k = 0; !found && k < 24; k++) {
        want.distance += 0.4
        for (const pitch of [1.2, 1.3, 1.38, 1.45]) if (free(want.yaw, pitch)) { want.pitch = pitch; found = true; break }
      }
    }
    for (let k = 0; k < 30; k++) {
      const [x, y, z] = eye(want.yaw, want.pitch, want.distance)
      if (y > lowest(x, z)) break
      want.pitch += 0.03
    }
    return want
  }

  update(dt, shot) {
    const want = this.wanted(shot)
    want.yaw += this.turn
    want.pitch = clamp(want.pitch + this.tilt, 0.03, 1.45)
    want.distance = clamp(want.distance * this.zoom * (shot.aspect < 1 ? 1.25 : 1), 2.2, 95)
    this.#clear(want)
    if (!this.now) this.now = { ...want, focus: [...want.focus] }
    const { now } = this
    const k = 1 - Math.exp(-dt * (this.grabbed ? 16 : want.slow ? 2.8 : 4))
    // What hardly moves any more comes to rest, so that the light can settle.
    const near = (a, b) => (Math.abs(b - a) < 2e-4 ? b : a + (b - a) * k)
    now.yaw = near(now.yaw, now.yaw + wrap(want.yaw - now.yaw))
    for (const key of ['pitch', 'distance', 'fov']) now[key] = near(now[key], want[key])
    now.focus = now.focus.map((v, i) => near(v, want.focus[i]))
    this.apply()
  }

  // Cuts to the new view instead of gliding.
  cut() {
    this.now = null
  }

  apply() {
    const { lens, now } = this
    lens.target = site(...now.focus)
    lens.yaw = TURN + now.yaw
    lens.pitch = now.pitch
    lens.distance = now.distance
    lens.fov = now.fov
  }
}
