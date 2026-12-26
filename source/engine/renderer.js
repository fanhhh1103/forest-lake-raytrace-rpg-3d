// The frame: rasterise -> bridge -> sun rays -> refresh cache -> light -> water -> filter -> crowd ->
// present -> final. The camera has a real lens and may stand anywhere.
import { Crowd, SAMPLES, VERTEX_LAYOUT, lightBindings } from './crowd.js'
import { TEXELS, WINDOW_CHUNKS } from './chunk.js'
import { Drops } from './drops.js'
import { GPUTimer, bindGroup, computePipeline, createBuffer } from './gpu.js'
import { toScreen } from './lens.js'
import { Plants } from './plants.js'
import { CACHE_CELL, CACHE_LAYERS, CACHE_SIDE, CACHE_SLICES, MAX_FIRES, SIZES, WAVE_SIZES } from './sizes.js'
import { Wake } from './wake.js'
import { Waves } from './waves.js'
import { PLANT_VERTEX } from './world.js'
import viewCode from './shaders/view.wgsl?raw'
import worldStructs from './shaders/world.wgsl?raw'
import terrainCode from './shaders/terrain.wgsl?raw'
import soilCode from './shaders/soil.wgsl?raw'
import gbufferCode from './shaders/gbuffer.wgsl?raw'
import raysCode from './shaders/rays.wgsl?raw'
import radianceCode from './shaders/radiance.wgsl?raw'
import historyCode from './shaders/history.wgsl?raw'
import bridgeCode from './shaders/bridge.wgsl?raw'
import cacheCode from './shaders/cache.wgsl?raw'
import surfaceCode from './shaders/surface.wgsl?raw'
import sunCode from './shaders/sun.wgsl?raw'
import materialCode from './shaders/material.wgsl?raw'
import lightCode from './shaders/light.wgsl?raw'
import waterCode from './shaders/water.wgsl?raw'
import filterCode from './shaders/filter.wgsl?raw'
import finalCode from './shaders/final.wgsl?raw'
import presentCode from './shaders/present.wgsl?raw'
import fireCode from './shaders/fire.wgsl?raw'
import ripplesCode from './shaders/ripples.wgsl?raw'
import presenceCode from './shaders/presence.wgsl?raw'
import crowdCode from './shaders/crowd.wgsl?raw'
import crowdLightCode from './shaders/crowdlight.wgsl?raw'

const worldCode = SIZES + worldStructs
const SHOWN = 'rgb10a2unorm' // format of the graded image
const FILTER_SPACINGS = [1, 2, 4, 8] // an even count leaves the result in the first texture
const CHUNK_VERTICES = TEXELS ** 2 * 6
const CACHE_CELL_BYTES = 64
const WATER = { none: 0, new: 1, followed: 2 } // keep in step with view.wgsl
const EMPTY_QUEUE = new Uint32Array([0, 1, 1, 0]) // dispatch size, then the number of pixels
const VIEW_FLOATS = 148 + 384
const MOST_LAMPS = 48
const STAGE_MARGIN = 0.06 // of the image height, for what water and waves push aside

const halton = (index, base) => {
  let result = 0
  for (let f = 1 / base; index > 0; index = Math.floor(index / base), f /= base) result += f * (index % base)
  return result
}

export class Renderer {
  frame = 0
  previous = null // the camera of the last traced frame
  jitter = [0, 0]

  constructor(device, canvas) {
    this.device = device
    this.canvas = canvas
    this.context = canvas.getContext('webgpu')
    this.format = navigator.gpu.getPreferredCanvasFormat()
    this.context.configure({ device, format: this.format, alphaMode: 'opaque', usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC })
    this.timer = new GPUTimer(device)
    let resolve
    this.ready = { crowd: Object.assign(new Promise((done) => (resolve = done)), { resolve: (value) => resolve(value) }) }
  }

  // Needs nothing of the world, so it can run while that is still on its way.
  async createPipelines(onStep = () => {}) {
    const { device } = this
    const raster = device.createShaderModule({ code: 'diagnostic(off, derivative_uniformity);\n' + viewCode + worldCode + terrainCode + soilCode + gbufferCode })
    const surfacePipeline = (name, buffers = [], vertex = name) =>
      device.createRenderPipelineAsync({
        layout: 'auto',
        vertex: { module: raster, entryPoint: `${vertex}Vertex`, buffers },
        fragment: { module: raster, entryPoint: `${name}Fragment`, targets: [{ format: 'rgba8unorm' }, { format: 'rgba16float' }] },
        primitive: { topology: 'triangle-list' },
        depthStencil: { format: 'depth32float', depthWriteEnabled: true, depthCompare: 'less' },
      })
    const rays = viewCode + worldCode + terrainCode + soilCode + raysCode
    const present = device.createShaderModule({
      code: 'diagnostic(off, derivative_uniformity);\n' + viewCode + worldCode + WAVE_SIZES + terrainCode + crowdCode + presentCode + ripplesCode + presenceCode + fireCode,
    })
    const final = device.createShaderModule({ code: finalCode })
    const imagePass = (module, entryPoint, format) =>
      device.createRenderPipelineAsync({ layout: 'auto', vertex: { module }, fragment: { module, entryPoint, targets: [{ format }] } })
    const crowdLight = rays + radianceCode + materialCode + crowdCode + crowdLightCode
    const TRANSFORMS = {
      arrayStride: 64, stepMode: 'instance',
      attributes: [0, 1, 2, 3].map((i) => ({ shaderLocation: i + 6, offset: i * 16, format: 'float32x4' })),
    }
    const compiling = {
      terrainPipeline: surfacePipeline('terrain'),
      turfPipeline: surfacePipeline('turf', [PLANT_VERTEX], 'plant'),
      plantPipeline: surfacePipeline('plant', [PLANT_VERTEX]),
      rigidPipeline: surfacePipeline('rigid', [VERTEX_LAYOUT, TRANSFORMS]),
      bridgePipeline: computePipeline(device, viewCode + historyCode + bridgeCode),
      cachePipeline: computePipeline(device, rays + radianceCode + cacheCode, { STOP_ABOVE: 1 }),
      sunPipeline: computePipeline(device, rays + surfaceCode + sunCode, { STOP_ABOVE: 1 }),
      lightPipeline: computePipeline(device, rays + surfaceCode + radianceCode + materialCode + historyCode + lightCode),
      waterPipeline: computePipeline(device, rays + surfaceCode + radianceCode + historyCode + waterCode, { STOP_ABOVE: 1 }),
      filterPipelines: Promise.all(FILTER_SPACINGS.map((SPACING) => computePipeline(device, viewCode + filterCode, { SPACING }))),
      crowdLightPipeline: computePipeline(device, crowdLight, { STOP_ABOVE: 1 }),
      crowdMirrorPipeline: computePipeline(device, crowdLight, { STOP_ABOVE: 1, MIRRORED: 1 }),
      crowd: Crowd.create(device, viewCode),
      waves: Waves.create(device),
      wake: Wake.create(device),
      drops: Drops.create(device, SHOWN),
      presentPipeline: imagePass(present, 'fs', SHOWN),
      finalPipeline: imagePass(final, 'fs', this.format),
    }
    // The girls can be dressed as soon as this one is there.
    this.ready.crowd.resolve(compiling.crowd.then((crowd) => (this.crowd = crowd)))
    let done = 0
    const names = Object.keys(compiling)
    const compiled = await Promise.all(names.map((name) => compiling[name].then((made) => (onStep(++done / names.length), made))))
    names.forEach((name, i) => (this[name] = compiled[i]))
  }

  // Bindings that stay the same for the life of the world.
  setWorld(world, placement) {
    const { device } = this
    this.world = world
    this.plants = new Plants(world)
    const buffer = (size, usage) => device.createBuffer({ size, usage: usage | GPUBufferUsage.COPY_DST })
    this.viewData = new Float32Array(VIEW_FLOATS)
    this.view = buffer(this.viewData.byteLength, GPUBufferUsage.UNIFORM)
    this.screen = buffer(16, GPUBufferUsage.UNIFORM)
    this.visible = buffer(world.instanceCount * 4, GPUBufferUsage.STORAGE)
    this.cache = buffer(CACHE_SIDE ** 2 * CACHE_LAYERS * CACHE_CELL_BYTES, GPUBufferUsage.STORAGE)
    this.placement = createBuffer(device, new Float32Array(placement.elements), GPUBufferUsage.VERTEX)

    this.clamp = device.createSampler({ magFilter: 'linear', minFilter: 'linear' })
    const filtering = { magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear', addressModeU: 'repeat', addressModeV: 'repeat' }
    const repeat = (this.repeat = device.createSampler(filtering))
    this.bark = device.createSampler({ ...filtering, maxAnisotropy: 4 })
    const { info, heights, soil, groundAlbedo, groundNormal, instances, cells, brickParts, voxels, directories } = world
    this.terrainGroup = bindGroup(device, this.terrainPipeline, [this.view, info, heights, repeat, soil, groundAlbedo, groundNormal])
    const plants = [this.view, null, heights, repeat, null, null, null, instances, null, this.visible]
    this.turfGroup = bindGroup(device, this.turfPipeline, plants)
    this.plantGroup = bindGroup(device, this.plantPipeline, plants)
    this.rigidGroup = bindGroup(device, this.rigidPipeline, [this.view])
    for (const { levels, kind } of world.species)
      for (const part of levels.flat())
        part.group = kind === 'grass'
          ? bindGroup(device, this.turfPipeline, [part.part], 1)
          : bindGroup(device, this.plantPipeline, [part.part, ...(part.images ?? this.#blank()), this.bark], 1)
    this.wake.bind(world, repeat)
    this.crowd.bind(this.view)

    // Everything that rays look at. Not every shader uses the colours of the ground and the cache.
    const raysFor = (pipeline, colours, cache) =>
      bindGroup(device, pipeline, [
        ...[this.view, info, heights, repeat, ...(colours ? [soil, groundAlbedo] : [null, null])],
        ...[voxels, cells, brickParts, cache && this.cache, directories],
      ])
    this.sunRayGroup = raysFor(this.sunPipeline, false, false)
    this.crowdRayGroup = raysFor(this.crowdLightPipeline, false, true)
    this.crowdMirrorRayGroup = raysFor(this.crowdMirrorPipeline, false, true)
    this.cacheGroup = raysFor(this.cachePipeline, true, true)
    this.rayGroup = raysFor(this.lightPipeline, true, true)
    this.waterRayGroup = raysFor(this.waterPipeline, true, true)
  }

  #blank() {
    if (this.blank) return this.blank
    const dot = (...rgba) => {
      const texture = this.device.createTexture({ size: [1, 1], format: 'rgba8unorm', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
      this.device.queue.writeTexture({ texture }, new Uint8Array(rgba), {}, [1, 1])
      return texture
    }
    return (this.blank = [dot(255, 255, 255, 255), dot(128, 128, 255, 255)])
  }

  // Screen-sized textures. History comes in pairs: one to read, one to write. `size` is what gets traced,
  // the canvas may be larger.
  resize(size, screen) {
    if (this.canvas.width !== screen[0] || this.canvas.height !== screen[1]) Object.assign(this.canvas, { width: screen[0], height: screen[1] })
    this.device.queue.writeBuffer(this.screen, 0, new Float32Array([...screen, 0, 0]))
    if (this.targets && size[0] === this.size[0] && size[1] === this.size[1]) return
    this.size = size
    this.previous = null
    for (const texture of Object.values(this.targets ?? {}).flatMap((item) => (item instanceof GPUTexture || Array.isArray(item) ? item : Object.values(item)))) texture.destroy()

    const { device } = this
    const { TEXTURE_BINDING, STORAGE_BINDING, RENDER_ATTACHMENT } = GPUTextureUsage
    const texture = (format, usage, extent = size, sampleCount = 1) =>
      device.createTexture({ size: extent, format, sampleCount, usage: usage | TEXTURE_BINDING })
    const pair = (format, usage = STORAGE_BINDING) => [0, 1].map(() => texture(format, usage))
    const layer = (extent) => ({
      albedo: texture('rgba8unorm', RENDER_ATTACHMENT, extent, SAMPLES),
      normal: texture('rgb10a2unorm', RENDER_ATTACHMENT, extent, SAMPLES),
      depth: texture('depth32float', RENDER_ATTACHMENT, extent, SAMPLES),
      colour: texture('rgba16float', STORAGE_BINDING, extent),
      height: texture('r32float', STORAGE_BINDING, extent),
    })
    const targets = (this.targets = {
      albedo: texture('rgba8unorm', RENDER_ATTACHMENT),
      shown: texture(SHOWN, RENDER_ATTACHMENT),
      normal: pair('rgba16float', RENDER_ATTACHMENT),
      depth: texture('depth32float', RENDER_ATTACHMENT),
      sunlight: texture('rg32float', STORAGE_BINDING),
      irradiance: pair('rgba16float'),
      light: pair('rgba32float'),
      meanAlbedo: pair('rgba16float'),
      carried: pair('rgba16float'),
      bed: pair('rgba16float'),
      mirror: pair('rgba16float'),
      water: pair('rgba16float'),
      eye: layer(size),
      lake: layer(size.map((length) => length >> 1)),
    })

    const { albedo, normal, depth, sunlight, irradiance, light, meanAlbedo, carried, bed, mirror, water, eye, lake } = targets
    this.queue?.destroy()
    this.queue = device.createBuffer({
      size: EMPTY_QUEUE.byteLength + size[0] * size[1] * 4,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.INDIRECT | GPUBufferUsage.COPY_DST,
    })
    this.crowdLightGroup = lightBindings(device, this.crowdLightPipeline, eye, this.crowd.sun)
    this.crowdMirrorGroup = lightBindings(device, this.crowdMirrorPipeline, lake, this.crowd.sun)
    this.frameGroups = [0, 1].map((now) => {
      const before = 1 - now
      return {
        bridge: bindGroup(device, this.bridgePipeline, [this.view, albedo, normal[now], carried[before], light[before], sunlight, this.queue, normal[before]]),
        sun: bindGroup(device, this.sunPipeline, [albedo, normal[now], depth, this.queue, sunlight], 1),
        light: bindGroup(device, this.lightPipeline, [
          ...[albedo, normal[now], depth, sunlight, light[before], meanAlbedo[before]],
          ...[light[now], meanAlbedo[now], irradiance[0], carried[before], carried[now], normal[before]],
        ], 1),
        water: bindGroup(device, this.waterPipeline, [
          ...[albedo, normal[now], depth, light[before], light[now], bed[before], mirror[before], water[before]],
          ...[bed[now], mirror[now], water[now], normal[before]],
        ], 1),
        filters: this.filterPipelines.map((pipeline, i) => bindGroup(device, pipeline, [this.view, irradiance[i % 2], normal[now], irradiance[1 - (i % 2)]])),
        present: bindGroup(device, this.presentPipeline, [
          ...[this.view, light[now], meanAlbedo[now], irradiance[0], normal[now], null],
          ...[this.world.info, carried[now], bed[now], mirror[now], water[now]],
          ...[eye.colour, eye.height, this.crowd.sun, lake.colour, lake.height],
          ...[this.world.heights, this.repeat, null, this.waves.texture, this.wake.texture, depth],
        ]),
      }
    })
    this.drops.bind(this.view, depth)
    this.finalGroup = bindGroup(device, this.finalPipeline, [null, targets.shown, this.clamp, this.screen])
  }

  // `historyLimit` caps how many old frames a pixel may lean on, `cacheRefreshes` does so for the cache.
  // A `finished` image needs no more light. Wind, water and everything that moves continue.
  render(camera, { time, mood, lamps, feet, fires, historyLimit, cacheRefreshes, debugView, finished, marker, haze, lakeLevel, middle }) {
    const { device, size, world, crowd } = this
    const past = this.previous ?? camera
    const reset = !this.previous
    const moved = !reset && (past.focal !== camera.focal || past.eye.some((v, i) => v !== camera.eye[i]) || past.toEye.some((v, i) => v !== camera.toEye[i]))
    if (reset || moved || this.detail !== this.plants.detail) {
      this.plants.update(camera)
      this.detail = this.plants.detail
      if (this.plants.total) device.queue.writeBuffer(this.visible, 0, this.plants.ids, 0, this.plants.total)
      this.waterInView = this.plants.wet
    }
    const followed = this.waterInView && !reset && this.waterBefore
    const water = this.waterInView ? (followed ? WATER.followed : WATER.new) : WATER.none
    if (!finished) this.jitter = [halton((this.frame % 64) + 1, 2) - 0.5, halton((this.frame % 64) + 1, 3) - 0.5]

    const encoder = device.createCommandEncoder()
    crowd.update()
    this.wake.update(encoder, middle, Math.min(0.1, Math.max(0, time - (this.time ?? time))))
    this.time = time
    const lit = mood.lamp.some((value) => value > 0) ? lamps.filter(({ feast, night }) => (!feast || mood.feast > 0) && (!night || mood.night > 0)).slice(0, MOST_LAMPS) : []
    const { sky } = mood
    const data = this.viewData
    data.fill(0)
    data.set([
      ...camera.right, camera.focal, ...camera.up, camera.near, ...camera.toEye, this.frame, ...camera.eye, moved ? 1 : 0,
      ...past.right, past.focal, ...past.up, camera.distance, ...past.toEye, mood.glow, ...past.eye, mood.feast,
      ...size, ...this.jitter, ...sky.direction, sky.radius, ...sky.sun, reset ? 0 : historyLimit,
      ...sky.zenith, cacheRefreshes, ...sky.horizon, sky.exposure, ...mood.lamp, lit.length,
      time, water, fires.length, debugView,
      ...this.cacheCorner, ...haze, ...(marker ? [...marker.position, marker.radius, marker.strength] : [0, 0, 0, 0]),
      ...this.wake.view, ...this.#stage(camera), lakeLevel, 0.55, 0, 0, ...crowd.sphere,
    ])
    fires.slice(0, MAX_FIRES).forEach(({ x, y, z, strength }, i) => data.set([x, y, z, strength], 84 + i * 4))
    feet.slice(0, 8).forEach((foot, i) => data.set(foot, 116 + i * 4))
    lit.forEach(({ position, power, radius, feast, night, tint = [0, 0, 0] }, i) => data.set([...position, power * (feast ? mood.feast : 1) * (night ? mood.night : 1), night ? -radius : radius, ...tint], 148 + i * 8))
    device.queue.writeBuffer(this.view, 0, data)

    const sunny = sky.sun[2] > 0
    if (!finished) {
      this.trace(encoder, this.frameGroups[this.frame % 2], this.frame % 2)
      this.previous = camera
      this.waterBefore = this.waterInView
      this.frame++
    }
    crowd.draw(encoder, this.targets, { reflects: this.waterInView, sunny }, finished ? this.timer.begin : undefined)
    const compute = encoder.beginComputePass()
    const light = (pipeline, rays, group, [width, height]) => {
      compute.setPipeline(pipeline)
      compute.setBindGroup(0, rays)
      compute.setBindGroup(1, group)
      compute.dispatchWorkgroups(Math.ceil(width / 8), Math.ceil(height / 8))
    }
    light(this.crowdLightPipeline, this.crowdRayGroup, this.crowdLightGroup, size)
    if (this.waterInView) light(this.crowdMirrorPipeline, this.crowdMirrorRayGroup, this.crowdMirrorGroup, size.map((length) => length >> 1))
    compute.end()
    if (this.waterInView) this.waves.update(encoder, time)
    this.present(encoder, this.frameGroups[(this.frame + 1) % 2].present)
    const timed = this.timer.resolve(encoder)
    device.queue.submit([encoder.finish()])
    if (timed) this.timer.read()
  }

  get cacheCorner() {
    return this.corner
  }

  // Keeps the light cache around one place.
  centreCache([x, z]) {
    this.corner = [x, z].map((metres) => Math.floor(metres / CACHE_CELL) - CACHE_SIDE / 2)
  }

  // Pixels around everything that moves, so that the rest of the image can skip looking for it.
  #stage(camera) {
    const [width, height] = this.size
    let [left, top, right, bottom] = [width, height, 0, 0]
    const spare = height * STAGE_MARGIN
    for (const { middle, radius } of this.crowd.shown) {
      const [x, y, away] = toScreen(camera, middle)
      if (away < -radius) continue
      if (away < radius * 1.5) return [0, 0, width, height]
      const reach = (radius * camera.focal) / (away - radius * 0.5) + spare
      left = Math.min(left, x - reach)
      right = Math.max(right, x + reach)
      top = Math.min(top, y - reach)
      bottom = Math.max(bottom, y + reach)
    }
    return [left, top, right, bottom]
  }

  trace(encoder, groups, now) {
    const { device, size } = this
    this.rasterise(encoder, now)
    const compute = encoder.beginComputePass()
    const screen = size.map((length) => Math.ceil(length / 8))
    const use = (pipeline, bindings) => {
      compute.setPipeline(pipeline)
      bindings.forEach((group, slot) => compute.setBindGroup(slot, group))
    }
    const dispatch = (pipeline, bindings, ...counts) => {
      use(pipeline, bindings)
      compute.dispatchWorkgroups(...counts)
    }
    device.queue.writeBuffer(this.queue, 0, EMPTY_QUEUE)
    dispatch(this.bridgePipeline, [groups.bridge], ...screen)
    use(this.sunPipeline, [this.sunRayGroup, groups.sun])
    compute.dispatchWorkgroupsIndirect(this.queue, 0)
    this.#refreshCache(dispatch)
    dispatch(this.lightPipeline, [this.rayGroup, groups.light], ...screen)
    if (this.waterInView) dispatch(this.waterPipeline, [this.waterRayGroup, groups.water], ...screen)
    this.filterPipelines.forEach((pipeline, i) => dispatch(pipeline, [groups.filters[i]], ...screen))
    compute.end()
  }

  #refreshCache(dispatch) {
    dispatch(this.cachePipeline, [this.cacheGroup], CACHE_SIDE / 4, Math.ceil(CACHE_LAYERS / CACHE_SLICES / 4), CACHE_SIDE / 4)
  }

  rasterise(encoder, now) {
    const { albedo, normal, depth } = this.targets
    const clear = (texture) => ({ view: texture.createView(), loadOp: 'clear', storeOp: 'store' })
    const pass = encoder.beginRenderPass({
      colorAttachments: [clear(albedo), clear(normal[now])],
      depthStencilAttachment: { view: depth.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' },
      timestampWrites: this.timer.begin,
    })
    // The town and the land first: they hide the most.
    const { town, species, origin } = this.world
    pass.setPipeline(this.rigidPipeline)
    pass.setBindGroup(0, this.rigidGroup)
    pass.setVertexBuffer(0, town.vertices)
    pass.setVertexBuffer(1, this.placement)
    pass.setIndexBuffer(town.indices, 'uint32')
    pass.drawIndexed(town.count)
    pass.setPipeline(this.terrainPipeline)
    pass.setBindGroup(0, this.terrainGroup)
    for (const { i, j } of this.plants.chunks) pass.draw(CHUNK_VERTICES, 1, 0, (j - origin[1]) * WINDOW_CHUNKS + i - origin[0])
    let current = null
    this.triangles = 0
    for (const { species: index, level, first, count } of this.plants.draws) {
      const { kind, levels } = species[index]
      const pipeline = kind === 'grass' ? this.turfPipeline : this.plantPipeline
      if (pipeline !== current) {
        pass.setPipeline((current = pipeline))
        pass.setBindGroup(0, kind === 'grass' ? this.turfGroup : this.plantGroup)
      }
      for (const part of levels[level]) {
        pass.setBindGroup(1, part.group)
        pass.setVertexBuffer(0, part.vertices)
        pass.setIndexBuffer(part.indices, part.format)
        pass.drawIndexed(part.count, count, 0, 0, first)
        this.triangles += (part.count / 3) * count
      }
    }
    pass.end()
  }

  present(encoder, group) {
    this.fill(encoder, this.targets.shown.createView(), this.presentPipeline, group, undefined, this.drops)
    this.fill(encoder, this.context.getCurrentTexture().createView(), this.finalPipeline, this.finalGroup, this.timer.end)
  }

  // Draws one triangle over a whole texture, and drops on top.
  fill(encoder, view, pipeline, group, timestampWrites, drops) {
    const pass = encoder.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }], timestampWrites })
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, group)
    pass.draw(3)
    if (drops && !drops.isEmpty) drops.draw(pass)
    pass.end()
  }
}
