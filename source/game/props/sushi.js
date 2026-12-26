// Sushi as solid pieces: hinoki boards with nigiri, maki and garnish. Shared by the counter, the tables
// and the guests' hands.
import { BoxGeometry, Color, CylinderGeometry, ExtrudeGeometry, Matrix4, Shape, SphereGeometry } from 'three'
import { TAU } from './mesh.js'

const at = (x, y, z) => new Matrix4().makeTranslation(x, y, z)
function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) }
export function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
  return (hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u) * (1 - v) + (hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u) * v
}
const stripes = (base, fat, turn, wide) => (x, y, z) => new Color((((x * turn + z) * 26) % 1 + 1) % 1 < wide ? fat : base)
export const TOPPINGS = {
  salmon: stripes(0xff6a2e, 0xffd9bf, 1.4, 0.22),
  tuna: (x, y, z) => new Color(0xb0162a).multiplyScalar(0.86 + 0.28 * noise(x * 60, z * 60)),
  hamachi: stripes(0xf2b79d, 0xfff0e6, -1.2, 0.16),
  ebi: stripes(0xff8a5c, 0xfff1e4, 2.6, 0.42),
  tamago: () => new Color(0xf7c838),
}

// One piece of nigiri around the origin of `place`, about 17 centimetres long at scale one.
export function nigiri(b, topping, place = new Matrix4()) {
  const put = (geometry, paint, x, y, z, finish = 0) => b.shape(geometry.translate(x, y, z), paint, finish, place)
  const rice = new SphereGeometry(1, 20, 12)
  const p = rice.attributes.position
  // Grains: a lumpy surface instead of a smooth pill.
  for (let i = 0; i < p.count; i++) {
    const k = 1 + 0.07 * (noise(p.getX(i) * 9 + 4, p.getZ(i) * 9 + p.getY(i) * 7) - 0.5)
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k)
  }
  put(rice.scale(0.074, 0.037, 0.041), 0xf8f5ea, 0, 0.034, 0)
  const slice = new SphereGeometry(1, 26, 12, 0, TAU, 0, Math.PI * 0.62)
  const q = slice.attributes.position
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i)
    q.setXYZ(i, x * 0.093, q.getY(i) * 0.024 - 0.012 * x * x, q.getZ(i) * 0.05 * (1 - 0.12 * x))
  }
  slice.computeVertexNormals()
  put(slice, TOPPINGS[topping], 0, 0.058, 0)
  if (topping === 'tamago' || topping === 'ebi') put(new BoxGeometry(0.022, 0.082, 0.094), 0x16241a, 0, 0.04, 0)
}

// A small stand under one piece, as on V2's counter.
export function platter(b, place) {
  const put = (geometry, paint, x, y, z, finish = 0) => b.shape(geometry.translate(x, y, z), paint, finish, place)
  put(new BoxGeometry(0.8, 0.045, 0.31), (x, y, z) => new Color(0xe2bd82).multiplyScalar(0.92 + 0.1 * Math.sin(x * 90 + noise(x * 20, z * 40) * 4)), 0, 0.0225, 0, 4)
  for (const x of [-0.3, 0.3]) put(new BoxGeometry(0.05, 0.05, 0.31), 0xc39a62, x, -0.025, 0, 4)
  const turn = (x, z, r) => new Matrix4().multiplyMatrices(place, at(x, 0.045, z).multiply(new Matrix4().makeRotationY(r)))
  ;[['salmon', -0.3, -0.07], ['salmon', -0.21, 0.07], ['tuna', -0.11, -0.07], ['tuna', -0.02, 0.07], ['hamachi', 0.08, -0.07], ['tamago', 0.17, 0.07]]
    .forEach(([kind, x, z]) => nigiri(b, kind, turn(x, z, 0.18)))
  for (const [x, z, core] of [[0.26, -0.08, 0xff7a3d], [0.33, -0.03, 0x5fb35a], [0.33, 0.075, 0xff7a3d]]) {
    put(new CylinderGeometry(0.036, 0.036, 0.05, 26), 0x14221a, x, 0.07, z)
    put(new CylinderGeometry(0.0305, 0.0305, 0.053, 26), 0xf8f5ea, x, 0.07, z)
    put(new CylinderGeometry(0.0135, 0.0135, 0.056, 16), core, x, 0.07, z)
  }
  for (let i = 0; i < 4; i++) put(new SphereGeometry(1, 14, 8).scale(0.032, 0.006, 0.024).rotateY(i * 0.7), 0xf6b3ae, 0.255 + 0.008 * i, 0.05 + 0.007 * i, 0.09)
  put(new SphereGeometry(0.024, 14, 10).scale(1, 0.75, 1), (x, y, z) => new Color(0x8dbf3a).multiplyScalar(0.8 + 0.35 * noise(x * 200, z * 200)), 0.2, 0.06, -0.1)
  const leaf = new Shape()
  leaf.moveTo(-0.07, 0)
  for (let i = 0; i <= 10; i++) leaf.lineTo(-0.07 + 0.14 * i / 10, 0.03 + 0.022 * (i % 2) + 0.034 * Math.sin(Math.PI * i / 10))
  leaf.lineTo(0.07, 0)
  put(new ExtrudeGeometry(leaf, { depth: 0.004, bevelEnabled: false }).rotateY(Math.PI / 2), 0x2c9c48, 0.128, 0.045, -0.02)
}
