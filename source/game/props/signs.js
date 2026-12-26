// The two signs of the lake, with letters that stand out of the wood. Built once by tools/bake.
import { BoxGeometry, Matrix4 } from 'three'
import { Batch, V } from './mesh.js'
import { letters } from './letters.js'

const put = (b, geometry, colour, finish, x, y, z) => b.shape(geometry, colour, finish, new Matrix4().makeTranslation(x, y, z))

// The red board that Clawd holds: 403 on both faces. It faces along x, like the fish.
function board(font) {
  const b = new Batch(6000)
  const turn = (side) => new Matrix4().makeRotationY((side * Math.PI) / 2)
  put(b, new BoxGeometry(0.034, 0.3, 0.5), 0xfff0d2, 39, 0, 0, 0)
  for (const side of [1, -1]) {
    b.shape(new BoxGeometry(0.46, 0.26, 0.008), 0xc41c1c, 39, new Matrix4().makeTranslation(side * 0.019, 0, 0).multiply(turn(side)))
    for (const glyph of letters(font, '403', 0.215, 0.012, 1.02)) b.shape(glyph, 0xfffaf0, 39, new Matrix4().makeTranslation(side * 0.021, 0, 0).multiply(turn(side)))
  }
  return b.finish()
}

// The one that Xiaoke carries: a cream board on a pole, held in the middle of the pole at the origin.
function plea(font) {
  const b = new Batch(20000)
  b.bar(V(0, -0.5, 0), V(0, 1.5, 0), 0.027, 0.024, 0x6a3b22, 4, 14)
  put(b, new BoxGeometry(1.5, 0.52, 0.05), 0x7a4427, 4, 0, 1.72, 0)
  for (const side of [1, -1]) {
    const face = new Matrix4().makeTranslation(0, 1.72, side * 0.026).multiply(new Matrix4().makeRotationY(side > 0 ? 0 : Math.PI))
    b.shape(new BoxGeometry(1.4, 0.43, 0.012), 0xf6dfa8, 0, face)
    letters(font, '403', 0.25, 0.022, 1).forEach((glyph) => b.shape(glyph, 0xc8321f, 0, face.clone().multiply(new Matrix4().makeTranslation(-0.42, -0.005, 0.006))))
    letters(font, '理性垂钓', 0.205, 0.022, 1).forEach((glyph) => b.shape(glyph, 0x5a2617, 0, face.clone().multiply(new Matrix4().makeTranslation(0.24, -0.003, 0.006))))
  }
  return b.finish()
}

export const signs = (font) => ({ board: board(font), plea: plea(font) })
