// Moves everything on the lake that is not a girl: rod, line, float, catches, the fish in the livewell and
// in the lake, coins and signs. All places are metres in front of the shop, see lakeside.js.
import { Matrix4, Quaternion, Vector3 } from 'three'
import { Prop } from '../../engine/crowd.js'
import { FAN, FISH, SPINE, fishMeshes, mouthOf } from '../props/fish.js'
import { RINGS, bobber, coin, heart, line, rod, sparkle } from '../props/gear.js'
import { still } from '../props/joints.js'
import { Batch, V } from '../props/mesh.js'
import { nigiri } from '../props/sushi.js'
import { TANK, site } from '../scene/lakeside.js'

export const LAKE = -0.95 // the level of the water
const UP = V(0, 1, 0)
const TURN = Math.PI * 1.25
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const ease = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t
const facing = (X, Y, Z) => new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(X, Y, Z))
// A frame that looks along x with its back up.
const heading = (x, up = UP) => {
  const z = new Vector3().crossVectors(x, up).normalize()
  return facing(x, new Vector3().crossVectors(z, x), z)
}
// How Clawd is shown off: by the tail, a little outward and up, in her free hand.
export const REACH = V(-0.5, -0.15, 0.86).normalize() // of that arm: x to her left, z ahead
const PALM = V(0, 0.205, -0.045) // in metres of the arm
const TAIL = V(-0.495, -0.065, 0) // just behind his last plate, in his own metres: his closed fan is inside her hand
const COINS = 18, STARS = 14, HEARTS = 8, SWIMMERS = 6, STRAYS = 5

export function buildStage(engine, signs) {
  const { crowd } = engine
  const toWorld = new Matrix4().makeRotationY(TURN).setPosition(...site(0, 0, 0))
  const toLocal = toWorld.clone().invert()
  const local = ([x, y, z]) => V(x, y, z).applyMatrix4(toLocal)
  const world = (v) => v.clone().applyMatrix4(toWorld).toArray()
  const put = (prop, matrix, joint = 0) => prop.set(new Matrix4().multiplyMatrices(toWorld, matrix), joint)
  const prop = (mesh, { joints = 1, radius = 0.5, ...options } = {}) => {
    const item = new Prop(mesh.count ? mesh : crowd.mesh(mesh, options), joints)
    item.radius = radius
    item.hidden = true
    return crowd.add(item)
  }

  const rods = [rod('bamboo'), rod('carbon')].map((made) => ({ ...made, prop: prop(made.mesh, { joints: made.joints.length, radius: 3 }) }))
  const lineMesh = crowd.mesh(line())
  const thread = prop(lineMesh, { joints: RINGS, radius: 4 })
  const threadOnRod = prop(lineMesh, { joints: RINGS, radius: 3 })
  const float = prop(bobber(), { radius: 0.4 })
  const fishes = fishMeshes(signs.board).map((mesh) => crowd.mesh(mesh))
  const makeFish = (kind) => Object.assign(prop(fishes[kind], { joints: kind === 4 ? 2 : SPINE.length, radius: 1 }), { kind })
  const catches = fishes.map((_, kind) => makeFish(kind))
  const tank = fishes.flatMap((_, kind) => Array.from({ length: kind === 4 ? 2 : 4 }, () => makeFish(kind)))
  const strays = [2, 1, 2, 1, 2].map(makeFish)
  const coins = crowd.mesh(coin()), stars = crowd.mesh(sparkle(), { casts: false }), hearts = crowd.mesh(heart(), { casts: false })
  const pools = {
    coin: Array.from({ length: COINS }, () => prop(coins, { radius: 0.3 })),
    star: Array.from({ length: STARS }, () => prop(stars, { radius: 0.3 })),
    heart: Array.from({ length: HEARTS }, () => prop(hearts, { radius: 0.3 })),
  }
  const bites = ['salmon', 'tuna', 'ebi', 'hamachi'].map((topping) => {
    const b = new Batch(4000)
    nigiri(b, topping)
    return prop(still(b.finish()), { radius: 0.3 })
  })
  const plea = prop(still(signs.plea), { radius: 1.6 })

  // The middle of the closed hand, a little way down the arm from the shoulder.
  const hand = (actor, side = 'Left', reach = 0.115) => {
    const at = actor.skeleton.names.indexOf(side + 'Arm') * 16
    const m = actor.skeleton.world
    return local([0, 1, 2].map((k) => m[at + 12 + k] + m[at + 4 + k] * reach))
  }

  // The middle of her free hand, which follows every sway and hop.
  const freeHand = (actor) => {
    const at = actor.skeleton.names.indexOf('RightArm') * 16
    const m = actor.skeleton.world
    return local([0, 1, 2].map((k) => m[at + 12 + k] + (m[at + k] * PALM.x + m[at + 4 + k] * PALM.y + m[at + 8 + k] * PALM.z) / actor.scale))
  }

  // Bends the blank from its grip toward `pull`. `load` is the angle at the tip in radians. The guides
  // hang on the side of the pull, as on a spinning rod. Returns the tip.
  function placeRod({ prop: item, joints, start, L, run }, grip, direction, pull, load, spare) {
    const Y = direction.clone().normalize()
    let X = new Vector3().crossVectors(Y, pull)
    if (X.lengthSq() < 1e-4) X = V(1, 0, 0)
    X.normalize()
    const thick = new Matrix4().makeScale(1.45, 1, 1.45) // a little stouter than life, to read from afar
    const places = []
    let p = grip.clone().addScaledVector(Y, start)
    let before = start
    joints.forEach((at, k) => {
      const share = (at - start) / (L - start)
      const angle = load * (0.12 * share + 0.88 * share ** 2.3)
      const y = Y.clone().applyAxisAngle(X, angle)
      p = p.clone().addScaledVector(y, at - before)
      before = at
      const z = new Vector3().crossVectors(X, y)
      const frame = new Matrix4().makeBasis(X, y, z).setPosition(p)
      put(item, frame.clone().multiply(thick).multiply(new Matrix4().makeTranslation(0, -at, 0)), k)
      places.push({ at, p, y, z })
    })
    item.middle = world(places[8].p)
    // The line runs from the reel through every guide.
    const through = (at, away) => {
      let k = 0
      while (k < places.length - 2 && places[k + 1].at < at) k++
      const [a, b] = [places[k], places[k + 1]]
      const t = clamp((at - a.at) / (b.at - a.at), -8, 1)
      return a.p.clone().lerp(b.p, t).addScaledVector(a.z, -away * 1.45)
    }
    const points = [through(0.09, 0.09), ...run.map(([at, away]) => through(at, away))]
    drawLine(threadOnRod, (t) => {
      const f = t * (points.length - 1)
      const i = Math.min(points.length - 2, Math.floor(f))
      return points[i].clone().lerp(points[i + 1], f - i)
    }, spare)
    return points.at(-1)
  }

  // A tube through any curve. It never gets thinner than most of a pixel, or it would break up.
  function drawLine(item, curve, spare) {
    const points = Array.from({ length: RINGS }, (_, i) => curve(i / (RINGS - 1)))
    const at = points.map((p, i) => {
      const along = points[Math.min(RINGS - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)])
      const width = spare(p)
      const turn = new Quaternion().setFromUnitVectors(UP, along.lengthSq() > 1e-10 ? along.normalize() : UP)
      put(item, new Matrix4().compose(p, turn, V(width, 1, width)), i)
      return p
    })
    item.middle = world(at[RINGS >> 1])
    item.radius = at[0].distanceTo(at[RINGS - 1]) / 2 + 0.3
    item.hidden = false
  }

  // Places a fish and lets a wave run down its back to the tail.
  function swim(item, place, turn, size, { beat = 0, swing = 0.3, curl = 0, held = 0 }) {
    item.hidden = false
    item.radius = size * 1.7
    const base = new Matrix4().compose(place, turn, V(size, size, size))
    item.middle = world(place)
    if (item.kind === 4) {
      // Clawd is stiff, but his fan beats in the water and closes in her hand.
      const fan = new Matrix4().compose(FAN, new Quaternion().setFromAxisAngle(V(0, 0, 1), swing * 0.7 * Math.sin(beat) * (1 - held)), V(lerp(1, 0.6, held), 1, lerp(1, 0.4, held)))
      put(item, base)
      return put(item, base.clone().multiply(fan).multiply(new Matrix4().makeTranslation(-FAN.x, -FAN.y, 0)), 1)
    }
    // The nose hardly moves, the tail the most.
    let [x, z, before] = [SPINE.at(-1), 0, SPINE.at(-1)]
    for (let k = SPINE.length - 1; k >= 0; k--) {
      const behind = clamp((1 - SPINE[k]) / 2.5)
      const angle = swing * (0.12 + 0.88 * behind ** 1.6) * Math.sin(beat - behind * 3.4) + curl * behind
      x -= (before - SPINE[k]) * Math.cos(angle)
      z += (before - SPINE[k]) * Math.sin(angle)
      before = SPINE[k]
      const joint = new Matrix4().makeRotationY(angle).setPosition(x, 0, z).multiply(new Matrix4().makeTranslation(-SPINE[k], 0, 0))
      put(item, new Matrix4().multiplyMatrices(base, joint), k)
    }
    item.middle = world(place)
  }

  const stage = { tip: V(), float: V(), caught: null, plea, catches, swim, put, local, world, fishes }

  // `splash(place, strength)` stirs the water and throws drops.
  stage.update = (s, actors, view, splash) => {
    const t = s.clock
    const [girl] = actors
    const h = s.heading - TURN
    const ahead = V(Math.sin(h), 0, Math.cos(h)), left = V(Math.cos(h), 0, -Math.sin(h))
    const at = local(girl.position)
    const grip = hand(girl)
    const kind = s.save.rod ? 1 : 0
    const gear = rods[kind]
    rods[0].prop.hidden = kind !== 0
    rods[1].prop.hidden = kind !== 1
    // Half a pixel and more, wherever the camera is.
    const eye = local(view.eye)
    const width = (p) => Math.max(0.0032, (0.62 * p.distanceTo(eye)) / view.focal)
    const target = s.target ? V(s.target[0], LAKE, s.target[1]) : at.clone().addScaledVector(ahead, 3.2).setY(LAKE)
    const aim = V(target.x - at.x, 0, target.z - at.z).normalize()
    const bob = V()
    const waves = 0.012 * Math.sin(t * 2.3) + 0.006 * Math.sin(t * 3.7 + 1)
    const raise = (angle, lean = 0.08) => aim.clone().multiplyScalar(Math.cos(angle)).addScaledVector(UP, Math.sin(angle)).addScaledVector(left, lean).normalize()
    const down = V(0, -1, 0)
    let tip, end
    let sag = 0
    let shown = null
    const { phase } = s
    for (const item of catches) item.hidden = true
    for (const item of bites) item.hidden = true

    if (phase === 'cast') {
      const u = clamp(s.age / s.castTime)
      const angle = u < 0.4 ? lerp(0.95, 2.1, ease(u / 0.4)) : u < 0.62 ? lerp(2.1, 0.5, ease((u - 0.4) / 0.22)) : 0.5
      // The rod loads up against its own weight on the way forward and springs back after the release.
      const load = u < 0.4 ? -0.25 * Math.sin((Math.PI * u) / 0.4) : u < 0.62 ? -1.0 * Math.sin((Math.PI * (u - 0.4)) / 0.22) : 0.5 * Math.sin((u - 0.62) * 26) * (1 - u)
      tip = placeRod(gear, grip, raise(angle, 0.12), aim.clone().addScaledVector(down, 0.6), load, width)
      if (u < 0.52) end = tip.clone().add(V(0, -0.42, 0)).addScaledVector(aim, -0.25 * Math.sin((Math.PI * u) / 0.52))
      else {
        const k = (u - 0.52) / 0.48
        end = tip.clone().lerp(target, ease(k) * 0.4 + k * 0.6).addScaledVector(UP, 1.5 * Math.sin(Math.PI * k))
        sag = 0.12 * Math.sin(Math.PI * k)
      }
      bob.copy(end)
    } else if (phase === 'wait' || phase === 'bite') {
      const bite = phase === 'bite'
      const tug = bite ? Math.abs(Math.sin(s.age * 9)) : 0
      bob.copy(target).setY(LAKE + waves - (bite ? 0.05 + 0.13 * tug : 0))
      tip = placeRod(gear, grip, raise(0.62), bob.clone().sub(grip).normalize().addScaledVector(down, 0.4), bite ? 0.5 + 0.45 * tug : 0.16 + 0.03 * Math.sin(t * 1.7), width)
      end = bob.clone().add(V(0, 0.16, 0))
      sag = bite ? 0.08 : 0.42
    } else if (phase === 'reel') {
      const progress = clamp(s.progress)
      const strain = clamp(s.tension)
      const edge = at.clone().addScaledVector(aim, 1.7).setY(LAKE)
      const fight = V(Math.sin(t * 3.1) * 0.4, 0, Math.cos(t * 2.3) * 0.25).multiplyScalar(1 - 0.6 * progress)
      bob.copy(target).lerp(edge, progress * 0.6).add(fight).setY(LAKE - 0.05 + waves + 0.04 * Math.sin(t * 9))
      const shake = 0.07 * Math.sin(t * 17) + 0.05 * Math.sin(t * 31)
      tip = placeRod(gear, grip, raise(1.0 + 0.2 * progress), bob.clone().sub(grip).normalize(), 0.75 + strain * 1.0 + shake, width)
      end = bob.clone().add(V(0, 0.12, 0))
      sag = 0.01
      // The catch fights below the float, near enough to the surface to be seen.
      const away = aim.clone().applyAxisAngle(UP, Math.sin(t * 3.1) * 0.9)
      const { size } = FISH[s.current]
      const place = bob.clone().addScaledVector(away, 0.2 + size * (s.current === 4 ? 0.5 : 0.95)).setY(LAKE - (s.current === 4 ? 0.02 : 0.03 + size * 0.12) - 0.05 * Math.sin(t * 6))
      const turn = heading(away.clone().negate())
      swim(catches[s.current], place, turn, size, { beat: t * 17, swing: 0.5 })
      stage.fought = { place: place.clone(), turn, kind: s.current }
      shown = { place, kind: s.current }
      if (t > (stage.next ?? 0)) { splash(bob.clone().addScaledVector(away, 0.6), 0.35 + 0.3 * strain); stage.next = t + 0.22 }
    } else if (phase === 'catch') {
      const { size } = FISH[s.current]
      const k = clamp(s.age / s.leapTime)
      // Clawd hangs by his tail in her free hand and wriggles around it. He would hide her face in front of her.
      const wriggle = s.current === 4 && new Quaternion().setFromAxisAngle(UP, h - Math.PI / 2 - 0.3 + 0.06 * Math.sin(s.age * 5.3))
        .multiply(new Quaternion().setFromAxisAngle(V(0, 0, 1), 0.2 + 0.05 * Math.sin(s.age * 7.1)))
        .multiply(new Quaternion().setFromAxisAngle(V(1, 0, 0), 0.09 * Math.sin(s.age * 11)))
      const hold = s.current === 4
        ? freeHand(girl).sub(TAIL.clone().multiplyScalar(size).applyQuaternion(wriggle))
        : at.clone().addScaledVector(ahead, 0.62 + 0.18 * size).add(V(0, 0.62 + 0.16 * size, 0))
      const place = target.clone().lerp(at.clone().addScaledVector(aim, 1.7).setY(LAKE), 0.6).lerp(hold, ease(k) * 0.35 + k * 0.65).addScaledVector(UP, 2.5 * Math.sin(Math.PI * k) * (1 - 0.2 * k))
      if (k < 1) {
        // Out of the water along an arc, nose first, bending with all its strength.
        const speed = aim.clone().negate().multiplyScalar(0.9).addScaledVector(UP, 2.3 * Math.cos(Math.PI * k)).normalize()
        const roll = s.current === 4 ? heading(aim.clone().negate().applyAxisAngle(UP, 0.9 * (1 - k))).slerp(wriggle, ease(clamp((k - 0.45) / 0.55))) : heading(speed)
        // The first moment still belongs to the fight: it turns upwards from where it swam.
        const before = stage.fought?.kind === s.current ? 1 - ease(clamp(s.age / 0.16)) : 0
        if (before) { place.lerp(stage.fought.place, before); roll.slerp(stage.fought.turn, before) }
        swim(catches[s.current], place, roll, size, { beat: s.age * 30, swing: 0.62, curl: 0.35 * Math.sin(s.age * 14), held: ease(clamp((k - 0.6) / 0.4)) })
      } else {
        if (s.current !== 4) place.y += 0.16 * Math.max(0, Math.sin((s.age - s.leapTime) * 7))
        const turn = s.current === 4 ? wriggle : heading(left.clone().negate().applyAxisAngle(UP, 0.12 * Math.sin(s.age * 9)))
        swim(catches[s.current], place, turn, size, { beat: s.age * 15, swing: 0.2, curl: 0.1, held: 1 })
      }
      shown = { place, kind: s.current }
      const nose = new Matrix4().fromArray(catches[s.current].matrices, s.current === 4 ? 0 : (SPINE.length - 1) * 16)
      const mouth = mouthOf(s.current).applyMatrix4(nose).applyMatrix4(toLocal)
      const lean = lerp(1.35, 1.75, ease(k))
      tip = placeRod(gear, k < 1 ? grip : grip.clone().addScaledVector(left, 0.05), raise(lean, 0.5 * k + 0.08), mouth.clone().sub(grip).normalize().addScaledVector(down, 0.3), lerp(1.5, 0.35, ease(k)), width)
      end = mouth
      sag = lerp(0.02, 0.3, ease(k))
      // The hook comes loose once the catch is out: the line swings back under the tip, clear of her face.
      const loose = ease(clamp((s.age - s.leapTime) / 0.45))
      if (loose) {
        end = mouth.clone().lerp(tip.clone().add(V(0.06 * Math.sin(t * 1.9), -0.32, 0.06 * Math.cos(t * 1.6))), loose)
        sag *= 1 - loose
      }
      bob.copy(tip).lerp(end, lerp(0.3, 1, loose)).addScaledVector(down, sag * 0.84 + lerp(0.1, 0.2, loose))
    } else {
      const sway = s.walking ? 0.06 * Math.sin(s.travel * 6.04) : 0.02 * Math.sin(t * 1.3)
      const up = ahead.clone().multiplyScalar(0.3).addScaledVector(UP, 0.86).addScaledVector(left, 0.5 + sway)
      tip = placeRod(gear, grip, up, ahead.clone().addScaledVector(down, 0.5), 0.16 + (s.walking ? 0.05 * Math.sin(s.travel * 12) : 0), width)
      bob.copy(tip).add(V(0.06 * Math.sin(t * 1.9), -0.5, 0.06 * Math.cos(t * 1.6)))
      end = bob.clone().add(V(0, 0.2, 0))
    }
    // A hanging line: straight when it is tight, a catenary when it is slack.
    const bend = 2.2
    const cosh = (x) => Math.cosh(bend * (2 * x - 1))
    drawLine(thread, (x) => tip.clone().lerp(end, x).addScaledVector(down, sag * ((Math.cosh(bend) - cosh(x)) / (Math.cosh(bend) - 1))), width)
    float.hidden = false
    const lean = new Quaternion().setFromAxisAngle(V(1, 0, 0), 0.09 * Math.sin(t * 2.1)).multiply(new Quaternion().setFromAxisAngle(V(0, 0, 1), 0.09 * Math.cos(t * 1.7) + (phase === 'reel' ? 0.5 : 0)))
    put(float, new Matrix4().compose(bob, lean, V(1.25, 1.25, 1.25)))
    stage.tip = tip
    stage.float = bob
    stage.caught = shown

    // The livewell shows what is in the basket, and a few residents when there is little.
    const stock = [...s.save.basket.slice(-SWIMMERS), 0, 2, 0, 1].slice(0, Math.max(4, Math.min(SWIMMERS, s.save.basket.length)))
    const free = tank.slice()
    for (const item of tank) item.hidden = true
    stock.forEach((wanted, n) => {
      const found = free.findIndex(({ kind: k }) => k === wanted)
      if (found < 0) return
      const [item] = free.splice(found, 1)
      const speed = (0.42 + 0.09 * n) * (n % 2 ? -1 : 1)
      const a = t * speed + n * 1.9
      const size = [0.2, 0.25, 0.24, 0.3, 0.42][wanted]
      const [x, z] = TANK.middle
      if (wanted === 4) return swim(item, V(x + 0.4 * Math.cos(n * 2), TANK.level - 0.05, z + 0.12), heading(V(0.3, 0, 1).normalize()), size, {})
      const round = V(x + 0.58 * Math.cos(a), TANK.level - 0.12 - 0.05 * n + 0.03 * Math.sin(t * 1.3 + n), z + 0.26 * Math.sin(a))
      const along = V(-0.58 * Math.sin(a), 0, 0.26 * Math.cos(a)).multiplyScalar(Math.sign(speed)).normalize()
      swim(item, round, heading(along), size, { beat: t * 9 + n * 2, swing: 0.3, curl: 0.22 * Math.sign(speed) })
    })
    // Wild ones circle in the lake.
    strays.forEach((item, n) => {
      const a = t * (0.13 + 0.03 * n) * (n % 2 ? -1 : 1) + n * 1.7
      const [cx, cz, rx, rz] = [[-3.2, 9.4, 2.6, 1.6], [3.6, 10.6, 2.9, 2.2], [0.4, 15.2, 4.2, 2], [-5.2, 11.2, 1.5, 1], [5.4, 17.4, 2, 1.4]][n]
      const place = V(cx + rx * Math.cos(a), LAKE - 0.17 - 0.03 * n, cz + rz * Math.sin(a))
      const along = V(-rx * Math.sin(a), 0, rz * Math.cos(a)).multiplyScalar(n % 2 ? -1 : 1).normalize()
      swim(item, place, heading(along), [0.24, 0.36, 0.38, 0.22, 0.34][n], { beat: t * 6 + n, swing: 0.28 })
    })

    // Xiaoke carries her plea wherever she goes.
    const [, , xiaoke] = actors
    const hx = xiaoke.heading - TURN
    const front = V(Math.sin(hx), 0, Math.cos(hx))
    const palm = hand(xiaoke, 'Left', 0.12).addScaledVector(front, 0.1)
    plea.hidden = false
    const nod = 0.05 * Math.sin(t * 2.4)
    put(plea, new Matrix4().compose(palm.add(V(0, 0.18, 0)), new Quaternion().setFromAxisAngle(UP, hx).multiply(new Quaternion().setFromAxisAngle(V(0, 0, 1), nod)), V(1, 1, 1)))

    // Sushi for everyone who queued.
    if (phase === 'sell') actors.slice(1).forEach((actor, n) => {
      const ha = actor.heading - TURN
      const face = V(Math.sin(ha), 0, Math.cos(ha))
      const bite = 0.5 + 0.5 * Math.sin(s.age * 5 + n)
      const place = local(actor.position).addScaledVector(face, 0.74).add(V(0, lerp(0.6, 0.84, bite), 0))
      bites[n].hidden = false
      put(bites[n], new Matrix4().compose(place, new Quaternion().setFromAxisAngle(UP, ha + 0.4), V(1.45, 1.45, 1.45)))
    })

    // Coins, hearts and sparks.
    const used = { coin: 0, star: 0, heart: 0 }
    for (const pool of Object.values(pools)) for (const item of pool) item.hidden = true
    for (const { kind: name, x, y, z, at: since, dx, dy, i } of s.fx) {
      const age = t - since
      const pool = pools[name]
      if (age < 0 || !pool || used[name] >= pool.length) continue
      const a = i * 2.39996 + x
      const drift = Math.abs(dx) * 0.55
      const height = name === 'heart' ? y + 0.55 * age : y + dy * 0.7 * age - 4.6 * age * age
      const size = 1 - ease(clamp((age - 1.05) / 0.35))
      if (size < 0.03) continue
      const item = pool[used[name]++]
      item.hidden = false
      const spin = new Quaternion().setFromAxisAngle(UP, age * (name === 'heart' ? 2 : 10) + i).multiply(new Quaternion().setFromAxisAngle(V(1, 0, 0), name === 'coin' ? 0.4 * Math.sin(age * 6 + i) : 0))
      const scale = size * { coin: 1.9, star: 0.7, heart: 1.5 }[name]
      put(item, new Matrix4().compose(V(x + Math.cos(a) * drift * age, Math.max(height, 0.2), z + Math.sin(a) * drift * age), spin, V(scale, scale, scale)))
    }
  }
  return stage
}
