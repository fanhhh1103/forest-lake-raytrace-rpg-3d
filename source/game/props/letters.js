// Turns drawn glyphs into solid letters. The outline follows the grey edge of the drawing, so it is
// smoother than its pixels.
import { ExtrudeGeometry, Path, Shape, ShapeUtils, Vector2 } from 'three'

function contours({ w, h, data }) {
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : data[y * w + x])
  const LEVEL = 127.5
  const next = new Map()
  const key = ([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`
  const cut = (x0, y0, x1, y1) => {
    const [a, b] = [at(x0, y0), at(x1, y1)]
    const t = (LEVEL - a) / (b - a)
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]
  }
  for (let y = -1; y < h; y++)
    for (let x = -1; x < w; x++) {
      const code = (at(x, y) > LEVEL) | ((at(x + 1, y) > LEVEL) << 1) | ((at(x + 1, y + 1) > LEVEL) << 2) | ((at(x, y + 1) > LEVEL) << 3)
      if (code === 0 || code === 15) continue
      const top = () => cut(x, y, x + 1, y)
      const right = () => cut(x + 1, y, x + 1, y + 1)
      const bottom = () => cut(x, y + 1, x + 1, y + 1)
      const left = () => cut(x, y, x, y + 1)
      const lines = {
        1: [[left, top]], 2: [[top, right]], 3: [[left, right]], 4: [[right, bottom]], 5: [[left, top], [right, bottom]],
        6: [[top, bottom]], 7: [[left, bottom]], 8: [[bottom, left]], 9: [[bottom, top]], 10: [[top, right], [bottom, left]],
        11: [[bottom, right]], 12: [[right, left]], 13: [[right, top]], 14: [[top, left]],
      }[code]
      for (const [from, to] of lines) next.set(key(from()), to())
    }
  const loops = []
  while (next.size) {
    const [first] = next.keys()
    const loop = []
    for (let k = first; next.has(k); ) {
      const point = next.get(k)
      next.delete(k)
      loop.push(point)
      k = key(point)
    }
    if (loop.length > 8) loops.push(loop)
  }
  return loops
}

// Drops points that lie within `slack` of the line between those that stay.
function straighten(points, slack) {
  const keep = new Uint8Array(points.length)
  const far = points.reduce((best, p, i) => (Math.hypot(p[0] - points[0][0], p[1] - points[0][1]) > best[1] ? [i, Math.hypot(p[0] - points[0][0], p[1] - points[0][1])] : best), [0, 0])[0]
  keep[0] = keep[far] = 1
  const split = (a, b) => {
    const [ax, ay] = points[a]
    const [bx, by] = points[b % points.length]
    const length = Math.hypot(bx - ax, by - ay) || 1
    let most = slack
    let found = -1
    for (let i = a + 1; i < b; i++) {
      const away = Math.abs((points[i][0] - ax) * (by - ay) - (points[i][1] - ay) * (bx - ax)) / length
      if (away > most) [most, found] = [away, i]
    }
    if (found < 0) return
    keep[found] = 1
    split(a, found)
    split(found, b)
  }
  split(0, far)
  split(far, points.length)
  return points.filter((_, i) => keep[i])
}

// One geometry per glyph, `size` metres to the em, centred on the text and standing on z = 0.
export function letters(font, text, size, depth, gap = 1) {
  const scale = size / font.size
  const advances = [...text].map((ch) => font.glyphs[ch].advance * size * gap)
  let x = -advances.reduce((sum, v) => sum + v, 0) / 2
  return [...text].map((ch, i) => {
    const glyph = font.glyphs[ch]
    const loops = contours(glyph).map((loop) =>
      straighten(loop, 0.35).map(([u, v]) => new Vector2((u - 10) * scale, (glyph.h / 2 + 4 - v) * scale)))
    const shapes = []
    const holes = []
    for (const loop of loops) (ShapeUtils.area(loop) > 0 ? holes : shapes).push(loop)
    // Which way round is solid depends on the drawing: the largest loop always is.
    const largest = loops.reduce((a, b) => (Math.abs(ShapeUtils.area(b)) > Math.abs(ShapeUtils.area(a)) ? b : a))
    const [solid, open] = shapes.includes(largest) ? [shapes, holes] : [holes, shapes]
    const outlines = solid.map((loop) => new Shape(loop))
    const inside = ([p], loop) => {
      let odd = false
      for (let a = 0, b = loop.length - 1; a < loop.length; b = a++)
        if (loop[a].y > p.y !== loop[b].y > p.y && p.x < ((loop[b].x - loop[a].x) * (p.y - loop[a].y)) / (loop[b].y - loop[a].y) + loop[a].x) odd = !odd
      return odd
    }
    for (const hole of open) {
      const around = solid.map((loop, k) => [k, Math.abs(ShapeUtils.area(loop))]).filter(([k]) => inside(hole, solid[k])).sort((a, b) => a[1] - b[1])[0]
      if (around) outlines[around[0]].holes.push(new Path(hole))
    }
    const geometry = new ExtrudeGeometry(outlines, { depth, bevelEnabled: false, curveSegments: 1 })
    geometry.translate(x, 0, 0)
    x += advances[i]
    return geometry
  })
}

export function readFont({ size, glyphs }) {
  const bytes = (text) => (globalThis.Buffer ? new Uint8Array(Buffer.from(text, 'base64')) : Uint8Array.from(atob(text), (c) => c.charCodeAt(0)))
  return { size, glyphs: Object.fromEntries(Object.entries(glyphs).map(([ch, glyph]) => [ch, { ...glyph, data: bytes(glyph.data) }])) }
}
