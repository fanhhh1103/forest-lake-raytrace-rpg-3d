// Everything one hears at the lake is a recording: a guitar piece and field recordings from game/assets/audio,
// mixed after levels.json, which also mixes the film. Browsers only allow sound after a first key or click, so
// `unlock` starts it, and the files are only fetched then.
import levels from '../assets/audio/levels.json'

const urls = Object.fromEntries(Object.entries(import.meta.glob('../assets/audio/*.mp3', { eager: true, query: '?url', import: 'default' })).map(([path, url]) => [path.match(/(\w+)\.mp3$/)[1], url]))
const SAVE = 'feiyu-lake-sound'
const gainOf = (db) => 10 ** (db / 20)

export function lakesideSound() {
  let context, master
  let enabled = localStorage.getItem(SAVE) !== 'off'
  let scene = 0
  let pulling = false
  let turn = 0
  const buffers = {}
  const faders = {}
  const failed = []
  const now = () => context.currentTime

  function start(buffer, gain, { delay = 0, loop, into = master } = {}) {
    const source = context.createBufferSource(), level = context.createGain()
    source.buffer = buffer
    level.gain.value = gain
    source.connect(level).connect(into)
    if (loop) Object.assign(source, { loop: true, loopStart: loop.from, loopEnd: loop.to })
    source.start(now() + delay, loop?.from ?? 0)
    return level
  }

  async function load(name) {
    const response = await fetch(urls[name])
    if (!response.ok) throw Error(`${name}: HTTP ${response.status}`)
    buffers[name] = await context.decodeAudioData(await response.arrayBuffer())
  }

  // Short sounds first, so that the very first cast already has them. Music and air follow and fade in.
  // A sound that does not arrive leaves a silence, never an error on the page.
  async function fetchAll() {
    const quiet = (name) => load(name).catch((error) => failed.push(String(error)))
    const later = ['music', ...Object.keys(levels.loops)]
    await Promise.all(Object.keys(urls).filter((name) => !later.includes(name)).map(quiet))
    await Promise.all(later.map(async (name) => {
      await quiet(name)
      if (!buffers[name]) return
      faders[name] = start(buffers[name], 0, { loop: levels.loops[name] ?? { from: 0, to: levels.music.seconds } })
      if (name === 'music') faders.music.gain.setTargetAtTime(gainOf(levels.music.gain), now(), 0.5)
      else if (name === 'reel') reelTo(pulling)
      else air(name, 1.2)
    }))
  }

  function reelTo(on) {
    faders.reel?.gain.setTargetAtTime(on ? gainOf(levels.loops.reel.gain) : 0, now(), 0.03)
  }

  function air(name, seconds) {
    const share = levels.beds[scene][name === 'day' ? 0 : 1]
    faders[name]?.gain.setTargetAtTime(share * gainOf(levels.loops[name].gain), now(), seconds)
  }

  function unlock() {
    if (context) {
      if (context.state === 'suspended' && !document.hidden) context.resume()
      return
    }
    context = new AudioContext()
    // A gentle ceiling, in case several splashes fall together.
    const ceiling = context.createDynamicsCompressor()
    Object.assign(ceiling.threshold, { value: -6 }), Object.assign(ceiling.ratio, { value: 12 }), Object.assign(ceiling.attack, { value: 0.002 }), Object.assign(ceiling.release, { value: 0.12 })
    master = context.createGain()
    master.gain.value = enabled ? 1 : 0
    master.connect(ceiling).connect(context.destination)
    document.addEventListener('visibilitychange', () => (document.hidden ? context.suspend() : context.resume()))
    fetchAll()
  }

  return {
    unlock,
    play(name) {
      if (!context || !enabled || context.state !== 'running') return
      for (const [clip, db, delay] of levels.events[name] ?? []) {
        const buffer = buffers[Array.isArray(clip) ? clip[turn++ % clip.length] : clip]
        if (buffer) start(buffer, gainOf(db), { delay })
      }
    },
    // The reel clicks for as long as she pulls.
    reel(on) {
      if (pulling === on) return
      pulling = on
      reelTo(on)
    },
    // Birds by day, crickets by night.
    scene(time) {
      if (scene === time) return
      scene = time
      for (const name of ['day', 'night']) if (context) air(name, 0.7)
    },
    toggle() {
      unlock()
      enabled = !enabled
      localStorage.setItem(SAVE, enabled ? 'on' : 'off')
      master.gain.setTargetAtTime(enabled ? 1 : 0, now(), 0.04)
    },
    get enabled() { return enabled },
    get state() { return { context: context?.state ?? 'locked', loaded: Object.keys(buffers).length, of: Object.keys(urls).length, failed, playing: Object.keys(faders), master: master?.gain.value } },
  }
}
