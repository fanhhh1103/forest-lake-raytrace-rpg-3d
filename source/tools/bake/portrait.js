// Photographs the solid fish for the album, on nothing: run in the page of the dev server.
//   const { portraits } = await import('/tools/bake/portrait.js'); await portraits(480) // PNG data URLs
import { ACESFilmicToneMapping, BufferAttribute, BufferGeometry, DirectionalLight, DoubleSide, HemisphereLight, Mesh, MeshStandardMaterial, OrthographicCamera, Scene, SRGBColorSpace, WebGLRenderer } from 'three'
import { readPack } from '../../engine/pack.js'
import { fishMeshes } from '../../game/props/fish.js'

function geometryOf({ vertices, indices }) {
  const count = vertices.byteLength / 40
  const [f, b, u] = [new Float32Array(vertices), new Int8Array(vertices), new Uint16Array(vertices)]
  const [p, n, c] = [new Float32Array(count * 3), new Float32Array(count * 3), new Float32Array(count * 3)]
  for (let i = 0; i < count; i++)
    for (let k = 0; k < 3; k++) {
      p[i * 3 + k] = f[i * 10 + k]
      n[i * 3 + k] = b[i * 40 + 12 + k] / 127
      c[i * 3 + k] = u[i * 20 + 8 + k] / 65535
    }
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(p, 3)).setAttribute('normal', new BufferAttribute(n, 3)).setAttribute('color', new BufferAttribute(c, 3))
  g.setIndex(new BufferAttribute(indices, 1))
  return g
}

export async function portraits(width = 480) {
  const pack = await readPack('/lake/signs.pack', {})
  const board = { vertices: pack.get('boardVertices').slice().buffer, indices: pack.get('boardIndices') }
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.outputColorSpace = SRGBColorSpace
  const out = fishMeshes(board).map((mesh, kind) => {
    const scene = new Scene()
    scene.add(new HemisphereLight(0xffffff, 0x9fb0a8, 2.4))
    const sun = new DirectionalLight(0xfff0d8, 3.2)
    sun.position.set(1.5, 3, 4)
    scene.add(sun)
    const body = new Mesh(geometryOf(mesh), new MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: DoubleSide }))
    body.rotation.set(0.16, kind === 4 ? -1.0 : -0.22, 0)
    body.updateMatrixWorld(true)
    scene.add(body)
    const box = body.geometry.clone().applyMatrix4(body.matrixWorld)
    box.computeBoundingBox()
    const { min, max } = box.boundingBox
    const [w, h] = [(max.x - min.x) * 1.04, (max.y - min.y) * 1.04]
    const [x, y] = [(max.x + min.x) / 2, (max.y + min.y) / 2]
    const camera = new OrthographicCamera(x - w / 2, x + w / 2, y + h / 2, y - h / 2, -20, 20)
    const size = w > h ? [width, Math.round((width * h) / w)] : [Math.round((width * w) / h), width]
    renderer.setSize(...size, false)
    renderer.render(scene, camera)
    return renderer.domElement.toDataURL('image/png')
  })
  renderer.dispose()
  return out
}
