// Everything that moves. Girls, rods, fish and coins are all meshes that hang on joints. They share one
// table of joints, one image for the eye, one for the mirror of the lake and one shadow map.
import { VERTEX_BYTES, compose } from './model.js'
import { bindGroup } from './gpu.js'
import crowdCode from './shaders/crowd.wgsl?raw'
import drawCode from './shaders/crowddraw.wgsl?raw'

export const SAMPLES = 4
const SUN_PIXELS = 3072
const MOST_JOINTS = 1400
const MOST_THINGS = 200
const THING_WORDS = 8

export const VERTEX_LAYOUT = {
  arrayStride: VERTEX_BYTES,
  attributes: [
    { shaderLocation: 0, offset: 0, format: 'float32x3' },
    { shaderLocation: 1, offset: 12, format: 'snorm8x4' },
    { shaderLocation: 2, offset: 16, format: 'unorm16x4' },
    { shaderLocation: 3, offset: 24, format: 'float32x2' },
    { shaderLocation: 4, offset: 32, format: 'uint8x4' },
    { shaderLocation: 5, offset: 36, format: 'unorm8x4' },
  ],
}

// Something with a skeleton that stands in the world. Set its place and motion, then render.
export class Actor {
  kind = 0
  hidden = false
  position = [0, 0, 0]
  heading = 0 // radians, 0 faces south (positive z)
  motion = [{ clip: 'idle', phase: 0, weight: 1 }]
  scale = 1
  radius = 1.5
  tint = [1, 1, 1]
  #place = new Float32Array(16)
  #turn = new Float32Array(4)

  constructor(skeleton, mesh) {
    this.skeleton = skeleton
    this.mesh = mesh
  }

  get middle() {
    const [x, y, z] = this.position
    return [x, y + 1, z]
  }

  pose() {
    this.#turn[1] = Math.sin(this.heading / 2)
    this.#turn[3] = Math.cos(this.heading / 2)
    compose(this.#place, 0, this.position, 0, this.#turn, 0)
    for (let k = 0; k < 12; k++) this.#place[k] *= this.scale
    this.floorY = this.position[1] + 0.004
    return (this.matrices = this.skeleton.pose(this.motion, this.#place, this.sizes, this.rig))
  }

  // Where a joint of the present pose lies in the world, with an offset in its own frame.
  joint(name, offset = [0, 0, 0]) {
    const at = this.skeleton.names.indexOf(name) * 16
    const m = this.skeleton.world
    return [0, 1, 2].map((k) => m[at + 12 + k] + m[at + k] * offset[0] + m[at + 4 + k] * offset[1] + m[at + 8 + k] * offset[2])
  }
}

// A prop: a mesh and as many matrices as it has joints, written by whoever moves it.
export class Prop {
  kind = 1
  hidden = false
  middle = [0, 0, 0]
  radius = 0.5
  shine = 0
  tint = [1, 1, 1]
  floorY = -1e6

  constructor(mesh, joints = 1) {
    this.mesh = mesh
    this.matrices = new Float32Array(joints * 16)
  }

  // Takes a three.js matrix.
  set(matrix, joint = 0) {
    this.matrices.set(matrix.elements, joint * 16)
    if (joint === 0) this.middle = matrix.elements.slice(12, 15)
    return this
  }

  pose() {
    return this.matrices
  }
}

export class Crowd {
  things = [] // actors and props
  shown = []
  sphere = [0, 0, 0, 8]

  static async create(device, viewCode) {
    const module = device.createShaderModule({ code: 'diagnostic(off, derivative_uniformity);\n' + viewCode + crowdCode + drawCode })
    const entry = (binding, visibility, resource) => ({ binding, visibility, ...resource })
    const { VERTEX, FRAGMENT } = GPUShaderStage
    const shared = device.createBindGroupLayout({
      entries: [
        entry(0, VERTEX | FRAGMENT, { buffer: { type: 'uniform' } }),
        entry(1, VERTEX | FRAGMENT, { buffer: { type: 'read-only-storage' } }),
        entry(2, VERTEX, { buffer: { type: 'read-only-storage' } }),
      ],
    })
    const coat = device.createBindGroupLayout({ entries: [entry(0, FRAGMENT, { texture: {} }), entry(1, FRAGMENT, { sampler: {} })] })
    const layout = device.createPipelineLayout({ bindGroupLayouts: [shared, coat] })
    const pipeline = (vertex, fragment, samples = SAMPLES) =>
      device.createRenderPipelineAsync({
        layout,
        vertex: { module, entryPoint: vertex, buffers: [VERTEX_LAYOUT] },
        fragment: fragment ? { module, entryPoint: fragment, targets: [{ format: 'rgba8unorm' }, { format: 'rgb10a2unorm' }] } : undefined,
        primitive: { topology: 'triangle-list', cullMode: 'none' },
        multisample: { count: samples },
        depthStencil: { format: fragment ? 'depth32float' : 'depth16unorm', depthWriteEnabled: true, depthCompare: 'less' },
      })
    const [eye, lake, sun] = await Promise.all([pipeline('seenByCamera', 'drawThing'), pipeline('seenByLake', 'drawMirrored'), pipeline('seenBySun', null, 1)])
    return new Crowd(device, { eye, lake, sun, shared, coat })
  }

  constructor(device, pipelines) {
    this.device = device
    this.pipelines = pipelines
    const { STORAGE, COPY_DST } = GPUBufferUsage
    this.jointData = new Float32Array(MOST_JOINTS * 16)
    this.thingData = new Float32Array(MOST_THINGS * THING_WORDS)
    this.thingWords = new Uint32Array(this.thingData.buffer)
    this.joints = device.createBuffer({ size: this.jointData.byteLength, usage: STORAGE | COPY_DST })
    this.table = device.createBuffer({ size: this.thingData.byteLength, usage: STORAGE | COPY_DST })
    this.sun = device.createTexture({ size: [SUN_PIXELS, SUN_PIXELS], format: 'depth16unorm', usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING })
    this.sampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear', mipmapFilter: 'linear', maxAnisotropy: 4 })
    const white = device.createTexture({ size: [1, 1], format: 'rgba8unorm', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
    device.queue.writeTexture({ texture: white }, new Uint8Array([255, 255, 255, 255]), {}, [1, 1])
    this.plain = this.coatOf(white)
  }

  bind(view) {
    this.group = this.device.createBindGroup({
      layout: this.pipelines.shared,
      entries: [view, this.table, this.joints].map((buffer, binding) => ({ binding, resource: { buffer } })),
    })
  }

  coatOf(texture) {
    return this.device.createBindGroup({
      layout: this.pipelines.coat,
      entries: [{ binding: 0, resource: texture.createView() }, { binding: 1, resource: this.sampler }],
    })
  }

  // `reflects` tells whether the lake shows it, `casts` whether it throws a shadow.
  mesh({ vertices, indices }, { coat = this.plain, reflects = true, casts = true } = {}) {
    const upload = (data, usage) => {
      const buffer = this.device.createBuffer({ size: data.byteLength, usage, mappedAtCreation: true })
      new Uint8Array(buffer.getMappedRange()).set(new Uint8Array(data.buffer ?? data, data.byteOffset ?? 0, data.byteLength))
      buffer.unmap()
      return buffer
    }
    return { vertices: upload(vertices, GPUBufferUsage.VERTEX), indices: upload(indices, GPUBufferUsage.INDEX), count: indices.length, coat, reflects, casts }
  }

  add(...things) {
    this.things.push(...things)
    return things[0]
  }

  // Poses everyone and finds a sphere around all of them for the shadow map.
  update() {
    this.shown = this.things.filter(({ hidden }) => !hidden).slice(0, MOST_THINGS)
    let joint = 0
    let [left, low, back, right, high, front] = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]
    this.shown.forEach((thing, i) => {
      const matrices = thing.pose()
      const at = i * THING_WORDS
      if ((joint + matrices.length / 16) > MOST_JOINTS) throw Error('too many joints')
      this.jointData.set(matrices, joint * 16)
      this.thingWords[at] = joint
      this.thingWords[at + 1] = thing.kind
      this.thingData[at + 2] = thing.floorY ?? -1e6
      this.thingData[at + 3] = thing.shine ?? 0
      this.thingData.set(thing.tint, at + 4)
      joint += matrices.length / 16
      const [x, y, z] = thing.middle
      const { radius } = thing
      left = Math.min(left, x - radius); right = Math.max(right, x + radius)
      low = Math.min(low, y - radius); high = Math.max(high, y + radius)
      back = Math.min(back, z - radius); front = Math.max(front, z + radius)
    })
    if (!this.shown.length) return
    this.device.queue.writeBuffer(this.joints, 0, this.jointData, 0, joint * 16)
    this.device.queue.writeBuffer(this.table, 0, this.thingData, 0, this.shown.length * THING_WORDS)
    // The sphere grows in steps and lies on a grid, so that shadows do not crawl while people walk.
    const half = Math.ceil(Math.hypot(right - left, high - low, front - back) / 2 / 2) * 2 + 1
    this.sphere = [...[(left + right) / 2, (low + high) / 2, (back + front) / 2].map(Math.round), half]
  }

  #draw(pass, pipeline, filter) {
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, this.group)
    let coat = null
    let mesh = null
    this.shown.forEach((thing, i) => {
      if (filter && !filter(thing)) return
      if (thing.mesh.coat !== coat) pass.setBindGroup(1, (coat = thing.mesh.coat))
      if (thing.mesh !== mesh) {
        mesh = thing.mesh
        pass.setVertexBuffer(0, mesh.vertices)
        pass.setIndexBuffer(mesh.indices, 'uint32')
      }
      pass.drawIndexed(mesh.count, 1, 0, 0, i)
    })
  }

  // Draws everyone as the eye, the lake and the sun see them. `targets` come from the renderer.
  draw(encoder, { eye, lake }, { reflects, sunny }, timestampWrites) {
    const image = ({ albedo, normal, depth }, stamp) => ({
      colorAttachments: [albedo, normal].map((texture) => ({ view: texture.createView(), loadOp: 'clear', storeOp: 'store' })),
      depthStencilAttachment: { view: depth.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' },
      timestampWrites: stamp,
    })
    let pass = encoder.beginRenderPass(image(eye, timestampWrites))
    this.#draw(pass, this.pipelines.eye)
    pass.end()
    pass = encoder.beginRenderPass(image(lake))
    if (reflects) this.#draw(pass, this.pipelines.lake, ({ mesh }) => mesh.reflects)
    pass.end()
    pass = encoder.beginRenderPass({
      colorAttachments: [],
      depthStencilAttachment: { view: this.sun.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' },
    })
    if (sunny) this.#draw(pass, this.pipelines.sun, ({ mesh }) => mesh.casts)
    pass.end()
  }
}

export const lightBindings = (device, pipeline, { albedo, normal, depth, colour, height }, sun) =>
  bindGroup(device, pipeline, [albedo, normal, depth, sun, colour, height], 1)
