import { Matrix4 } from 'three'
import { Engine } from '../../engine/engine.js'
import { readPack } from '../../engine/pack.js'
import { camp, site } from '../scene/lakeside.js'
import { lamps } from '../scene/lamps.js'
import sizes from '../assets/lake.json'
import { loadCrew } from './crew.js'
import { play } from './play.js'
import { LAKE, buildStage } from './stage.js'
import './lake.css'

const loader = window.Trial
const photos = import.meta.glob('../assets/ui/fish-*.webp', { eager: true, query: '?url', import: 'default' })
// All numbers are those of the original lake in game/scene/realm.js.
const WATER = { absorption: [1.25, 0.46, 0.5], tint: [0.0022, 0.0105, 0.0125], reflectivity: 5.6, ripple: 0.017 }
const WARM_UP = 26 // frames traced before the curtain rises

async function start() {
  loader.step(1, '正在唤醒森林湖')
  await loader.paint()
  await loader.check('webgpu')
  const engine = await Engine.create(document.getElementById('lake'))
  engine.device.addEventListener('uncapturederror', ({ error }) => loader.fail(error))
  engine.device.lost.then((info) => loader.fail(info.message || '画面设备断开，请重新加载。'))
  const { world, renderer } = engine
  const names = Object.keys(sizes).filter((name) => name !== 'pictures' && !name.startsWith('crew-'))
  const total = Object.values(sizes).reduce((sum, size) => sum + size, 0)
  const progress = { bytes: 0, built: 0, shaders: 0, crew: 0 }
  const say = () => {
    const { bytes, built, shaders, crew } = progress
    const loading = bytes < total
    const label = loading ? '正在下载湖边的树和小店' : crew < 1 ? '正在迎接五位客人' : built < names.length ? '正在把森林搬上显卡' : '正在准备光线追踪'
    const detail = loading ? `${(bytes / 1e6).toFixed(0)} / ${(total / 1e6).toFixed(0)} MB` : ''
    loader.step(2 + 44 * Math.min(1, bytes / total) + 16 * (built / names.length) + 8 * crew + 16 * shaders, label, detail)
  }

  // Everything at once: downloads, uploads and shaders do not wait for each other.
  let signs
  const arrived = (n) => { progress.bytes += n; say() }
  const build = async (name) => {
    const pack = await readPack(`./lake/${name}.pack`, { signal: loader.signal, onBytes: arrived })
    if (name === 'land') world.setLand(pack, WATER)
    else if (name === 'bricks') world.setBricks(pack)
    else if (name === 'ground') await world.setGround(pack)
    else if (name === 'town') world.setTown(pack)
    else if (name === 'signs') signs = Object.fromEntries(['board', 'plea'].map((sign) => [sign, { vertices: pack.get(sign + 'Vertices').slice().buffer, indices: pack.get(sign + 'Indices') }]))
    else await world.addSpecies(pack)
    progress.built++
    say()
  }
  const pipelines = renderer.createPipelines((share) => { progress.shaders = share; say() })
  const [actors] = await Promise.all([
    renderer.ready.crowd.then(() => loadCrew(engine, loader, (share) => { progress.crew = share; say() }, arrived)),
    pipelines,
    ...names.map(build),
  ])
  loader.signal.throwIfAborted()

  loader.step(88, '正在摆好鱼竿、活鱼和寿司')
  await loader.paint()
  renderer.setWorld(world, new Matrix4().makeRotationY(Math.PI * 1.25).setPosition(...site(0, 0, 0)))
  const [cx, , cz] = site(0, 0, 8)
  renderer.centreCache([cx, cz])
  engine.lamps = lamps().map(({ x, y, z, ...rest }) => ({ position: site(x, y, z), ...rest }))
  const [x, y, z] = site(camp[0], 0.15, camp[1])
  engine.fires = [{ x, y, z, strength: 1.35 }]
  engine.lakeLevel = site(0, LAKE, 0)[1]
  engine.crowd.add(...actors)
  const stage = buildStage(engine, signs)
  const icons = Object.keys(photos).sort().map((path) => Object.assign(new Image(), { src: photos[path] }))
  const lake = (window.lake = { engine, actors, stage, icons, canvas: document.getElementById('view') })
  const game = play(lake)
  engine.canvas.hidden = false

  // The first frames are traced behind the curtain, so that it opens on a finished image.
  for (let i = 0; i < WARM_UP; i++) {
    loader.signal.throwIfAborted()
    game.tick(1 / 60)
    if (i % 4 === 3) {
      await engine.device.queue.onSubmittedWorkDone()
      loader.step(90 + (9 * i) / WARM_UP, '第一缕光正在照进森林', `${i + 1} / ${WARM_UP}`)
      await loader.paint()
    }
  }
  await engine.device.queue.onSubmittedWorkDone()
  game.run()
  await loader.ready()
}
start().catch((error) => { loader.fail(error); console.error(error) })
