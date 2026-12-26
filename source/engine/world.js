// The world on the graphics card: the land, the voxels that rays walk through, and the meshes that the
// eye sees. All of it was prepared by tools/bake and only has to be uploaded. No light is stored in it.
import { CELLS, CHUNK, INSTANCE_FLOATS, PART_WORDS, TEXELS, WINDOW_CHUNKS } from './chunk.js'
import { decode } from './pack.js'
import { BLOCK, PLANK } from './voxelize.js'
import blitCode from './shaders/blit.wgsl?raw'

const WINDOW = CHUNK * WINDOW_CHUNKS // metres
const SIDE_TEXELS = TEXELS * WINDOW_CHUNKS
const SIDE_CELLS = CELLS * WINDOW_CHUNKS
const SIDE_VOXELS = PLANK * BLOCK
const VERTEX_BYTES = 20

const wrap = (value) => ((value % WINDOW_CHUNKS) + WINDOW_CHUNKS) % WINDOW_CHUNKS

export class World {
  species = [] // by the index that instances carry
  chunks = []
  height0 = new Float32Array(SIDE_TEXELS ** 2 * 2) // of the ground and of the water

  constructor(device) {
    this.device = device
    this.blits = {}
  }

  #buffer(data, usage) {
    const buffer = this.device.createBuffer({ size: Math.max(32, (data.byteLength + 3) & ~3), usage, mappedAtCreation: true })
    new Uint8Array(buffer.getMappedRange()).set(new Uint8Array(data.buffer, data.byteOffset, data.byteLength))
    buffer.unmap()
    return buffer
  }

  // --- Land ---------------------------------------------------------------

  setLand(pack, { absorption, tint, reflectivity, ripple }) {
    const { device } = this
    const { origin, chunks, flora } = pack.info
    const { STORAGE, UNIFORM } = GPUBufferUsage
    const heights = pack.get('heights')
    const soil = pack.get('soil')
    const cells = new Float32Array(SIDE_CELLS ** 2 * 4)
    const packedCells = pack.get('cells')
    this.origin = origin
    this.flora = flora
    const instances = pack.get('instances')
    const soils = new Uint8Array(SIDE_TEXELS ** 2 * 4)
    let [firstInstance, firstPart] = [0, 0]
    chunks.forEach((chunk, n) => {
      const [column, row] = [wrap(chunk.i), wrap(chunk.j)]
      for (let line = 0; line < TEXELS; line++) {
        const to = (row * TEXELS + line) * SIDE_TEXELS + column * TEXELS
        const from = (n * TEXELS + line) * TEXELS
        this.height0.set(heights.subarray(from * 2, (from + TEXELS) * 2), to * 2)
        soils.set(soil.subarray(from * 4, (from + TEXELS) * 4), to * 4)
      }
      for (let line = 0; line < CELLS; line++) {
        const to = ((row * CELLS + line) * SIDE_CELLS + column * CELLS) * 4
        const from = (n * CELLS + line) * CELLS * 4
        cells.set(packedCells.subarray(from, from + CELLS * 4), to)
        for (let k = 0; k < CELLS; k++) cells[to + k * 4] += firstPart
      }
      this.chunks.push({
        ...chunk,
        first: firstInstance,
        instances: instances.slice(firstInstance * INSTANCE_FLOATS, (firstInstance + chunk.instances) * INSTANCE_FLOATS),
      })
      firstInstance += chunk.instances
      firstPart += chunk.parts
    })
    const texture = (format) =>
      device.createTexture({ size: [SIDE_TEXELS, SIDE_TEXELS], format, usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
    const full = device.features.has('float32-filterable')
    this.heights = texture(full ? 'rg32float' : 'rg16float')
    this.soil = texture('rgba8unorm')
    const texels = full ? this.height0 : new Float16Array(this.height0)
    device.queue.writeTexture({ texture: this.heights }, texels, { bytesPerRow: SIDE_TEXELS * 2 * texels.BYTES_PER_ELEMENT }, [SIDE_TEXELS, SIDE_TEXELS])
    device.queue.writeTexture({ texture: this.soil }, soils, { bytesPerRow: SIDE_TEXELS * 4 }, [SIDE_TEXELS, SIDE_TEXELS])
    this.instances = this.#buffer(instances, STORAGE)
    this.instanceCount = firstInstance
    this.brickParts = this.#buffer(pack.get('parts'), STORAGE)
    this.cells = this.#buffer(cells, STORAGE)
    const most = (key) => chunks.reduce((found, chunk) => Math.max(found, chunk[key]), 0)
    this.info = this.#buffer(
      new Float32Array([origin[0] * CHUNK, origin[1] * CHUNK, most('top'), most('steepest'), ...absorption, ripple, ...tint, reflectivity]),
      UNIFORM,
    )
    if (firstPart * PART_WORDS !== pack.get('parts').length) throw Error('the ray grid does not fit its chunks')
  }

  setBricks(pack) {
    const { device } = this
    const { planks } = pack.info
    const voxels = pack.get('voxels')
    const layers = Math.ceil(planks / PLANK)
    this.voxels = device.createTexture({
      size: [SIDE_VOXELS, SIDE_VOXELS, layers * BLOCK], dimension: '3d', format: 'r32uint',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
    })
    const words = SIDE_VOXELS * BLOCK ** 2
    for (let plank = 0; plank < planks; plank++)
      device.queue.writeTexture(
        { texture: this.voxels, origin: [0, (plank % PLANK) * BLOCK, Math.floor(plank / PLANK) * BLOCK] },
        voxels,
        { offset: plank * words * 4, bytesPerRow: SIDE_VOXELS * 4, rowsPerImage: BLOCK },
        [SIDE_VOXELS, BLOCK, BLOCK],
      )
    this.directories = this.#buffer(pack.get('entries'), GPUBufferUsage.STORAGE)
    this.brickBytes = voxels.byteLength + pack.get('entries').byteLength
  }

  setTown(pack) {
    this.town = {
      vertices: this.#buffer(pack.get('vertices'), GPUBufferUsage.VERTEX),
      indices: this.#buffer(pack.get('indices'), GPUBufferUsage.INDEX),
      count: pack.get('indices').length,
    }
  }

  // --- Images -------------------------------------------------------------

  // Draws images into the layers of a texture. `mix` puts the red of a second image into the alpha.
  async #blit(format) {
    const { device } = this
    this.module ??= device.createShaderModule({ code: blitCode })
    this.sampler ??= device.createSampler({ magFilter: 'linear', minFilter: 'linear' })
    return (this.blits[format] ??= device.createRenderPipelineAsync({
      layout: 'auto', vertex: { module: this.module }, fragment: { module: this.module, targets: [{ format }] },
    }))
  }

  #image(bitmap, format) {
    const { TEXTURE_BINDING, COPY_DST, RENDER_ATTACHMENT } = GPUTextureUsage
    const size = [bitmap.width, bitmap.height]
    const texture = this.device.createTexture({ size, format, usage: TEXTURE_BINDING | COPY_DST | RENDER_ATTACHMENT })
    this.device.queue.copyExternalImageToTexture({ source: bitmap }, { texture, premultipliedAlpha: false }, size)
    bitmap.close()
    return texture
  }

  // One image with all its smaller copies, for the clothes of the girls.
  async coat(bitmap) {
    const format = 'rgba8unorm-srgb'
    const pipeline = await this.#blit(format)
    const levels = Math.floor(Math.log2(Math.max(bitmap.width, bitmap.height))) + 1
    const { TEXTURE_BINDING, COPY_DST, RENDER_ATTACHMENT } = GPUTextureUsage
    const size = [bitmap.width, bitmap.height]
    const texture = this.device.createTexture({ size, format, mipLevelCount: levels, usage: TEXTURE_BINDING | COPY_DST | RENDER_ATTACHMENT })
    this.device.queue.copyExternalImageToTexture({ source: bitmap }, { texture }, size)
    const flag = this.#buffer(new Float32Array([0]), GPUBufferUsage.UNIFORM)
    const encoder = this.device.createCommandEncoder()
    for (let level = 1; level < levels; level++) {
      const [from, to] = [level - 1, level].map((baseMipLevel) => texture.createView({ baseMipLevel, mipLevelCount: 1 }))
      const pass = encoder.beginRenderPass({ colorAttachments: [{ view: to, loadOp: 'clear', storeOp: 'store' }] })
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, this.device.createBindGroup({
        layout: pipeline.getBindGroupLayout(0),
        entries: [from, from, this.sampler, { buffer: flag }].map((resource, binding) => ({ binding, resource })),
      }))
      pass.draw(3)
      pass.end()
    }
    this.device.queue.submit([encoder.finish()])
    bitmap.close()
    return texture
  }

  async setGround(pack) {
    const { device } = this
    const { layers, size } = pack.info
    const [albedo, normal, relief] = await Promise.all(
      ['albedo', 'normal', 'relief'].map((name) => Promise.all(layers.map((_, i) => decode(pack.get(name + i))))),
    )
    const levels = Math.log2(size) + 1
    const make = async (format, images, alphas) => {
      const pipeline = await this.#blit(format)
      const texture = device.createTexture({
        size: [size, size, layers.length], format, mipLevelCount: levels,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT,
      })
      const encoder = device.createCommandEncoder()
      const used = []
      const draw = (layer, level, from, alpha) => {
        const view = texture.createView({ dimension: '2d', baseArrayLayer: layer, arrayLayerCount: 1, baseMipLevel: level, mipLevelCount: 1 })
        const pass = encoder.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }] })
        const flag = this.#buffer(new Float32Array([alpha ? 1 : 0]), GPUBufferUsage.UNIFORM)
        used.push(flag)
        pass.setPipeline(pipeline)
        pass.setBindGroup(0, device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [from, alpha ?? from, this.sampler, { buffer: flag }].map((resource, binding) => ({ binding, resource })),
        }))
        pass.draw(3)
        pass.end()
      }
      images.forEach((bitmap, layer) => {
        const source = this.#image(bitmap, format)
        const alpha = alphas && this.#image(alphas[layer], 'rgba8unorm')
        used.push(source, ...(alpha ? [alpha] : []))
        draw(layer, 0, source.createView(), alpha?.createView())
        for (let level = 1; level < levels; level++)
          draw(layer, level, texture.createView({ dimension: '2d', baseArrayLayer: layer, arrayLayerCount: 1, baseMipLevel: level - 1, mipLevelCount: 1 }))
      })
      device.queue.submit([encoder.finish()])
      for (const item of used) item.destroy()
      return texture
    }
    ;[this.groundAlbedo, this.groundNormal] = await Promise.all([make('rgba8unorm-srgb', albedo, relief), make('rgba8unorm', normal)])
  }

  // --- Plants -------------------------------------------------------------

  // An atlas holds the full size on its left and the smaller copies stacked on its right.
  async #plantImage(bytes, size, levels, format) {
    const bitmap = await decode(bytes)
    const { TEXTURE_BINDING, COPY_DST, RENDER_ATTACHMENT } = GPUTextureUsage
    const count = Math.min(levels, 11)
    const texture = this.device.createTexture({ size: [size, size], format, mipLevelCount: count, usage: TEXTURE_BINDING | COPY_DST | RENDER_ATTACHMENT })
    for (let level = 0, y = 0; level < count; level++) {
      const side = Math.max(1, size >> level)
      this.device.queue.copyExternalImageToTexture(
        { source: bitmap, origin: level ? [size, y] : [0, 0] },
        { texture, mipLevel: level, premultipliedAlpha: false },
        [side, side],
      )
      if (level) y += side
    }
    bitmap.close()
    this.textureBytes = (this.textureBytes ?? 0) + size * size * 5.33
    return texture
  }

  async addSpecies(pack) {
    const { info } = pack
    const { VERTEX, INDEX, UNIFORM } = GPUBufferUsage
    const images = await Promise.all(
      info.materials.map(async (material, m) =>
        material.textured
          ? Promise.all([
              this.#plantImage(pack.get(`albedo${m}`), material.size, material.levels, 'rgba8unorm-srgb'),
              this.#plantImage(pack.get(`normal${m}`), material.normalSize, material.normalLevels, 'rgba8unorm'),
            ])
          : null,
      ),
    )
    const levels = info.levels.map((parts, level) =>
      parts.map(({ material, uvReach, tone, triangles }, k) => {
        const { leaf } = info.materials[material]
        // Leaves of trees move in the wind and glow against the light. Grass only glows. Wood and rock do neither.
        const mask = info.kind === 'grass' ? 0.75 : info.name === 'boulder' ? 0 : leaf ? 1 : info.kind === 'tree' ? 0 : 0.75
        const index = pack.get(`i${level}_${k}`)
        const vertices = pack.get(`v${level}_${k}`)
        this.meshBytes = (this.meshBytes ?? 0) + vertices.byteLength + index.byteLength
        return {
          count: triangles * 3,
          images: images[material],
          format: index instanceof Uint16Array ? 'uint16' : 'uint32',
          vertices: this.#buffer(vertices, VERTEX),
          indices: this.#buffer(index, INDEX),
          part: this.#buffer(new Float32Array([info.reach, uvReach, tone, mask, info.kind === 'grass' ? 1 : 0, info.high, 0, 0]), UNIFORM),
        }
      }),
    )
    this.species[info.index] = { ...info, levels }
  }

  // --- Questions ----------------------------------------------------------

  // Height of the solid ground, just as the graphics card sees it.
  groundHeight(x, z) {
    return this.#read(x, z, 0)
  }

  // The same, or the water above it.
  height(x, z) {
    return Math.max(this.#read(x, z, 1), this.#read(x, z, 0))
  }

  waterHeight(x, z) {
    return this.#read(x, z, 1)
  }

  #read(x, z, channel) {
    const [u, v] = [(x / WINDOW) * SIDE_TEXELS - 0.5, (z / WINDOW) * SIDE_TEXELS - 0.5]
    const [i, j] = [Math.floor(u), Math.floor(v)]
    const [s, t] = [u - i, v - j]
    const at = (a, b) => {
      const [column, row] = [a, b].map((index) => ((index % SIDE_TEXELS) + SIDE_TEXELS) % SIDE_TEXELS)
      return this.height0[(row * SIDE_TEXELS + column) * 2 + channel]
    }
    return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t
  }
}

export const PLANT_VERTEX = {
  arrayStride: VERTEX_BYTES,
  attributes: [
    { shaderLocation: 0, offset: 0, format: 'snorm16x4' },
    { shaderLocation: 1, offset: 8, format: 'snorm8x4' },
    { shaderLocation: 2, offset: 12, format: 'snorm16x2' },
    { shaderLocation: 3, offset: 16, format: 'unorm8x4' },
  ],
}
