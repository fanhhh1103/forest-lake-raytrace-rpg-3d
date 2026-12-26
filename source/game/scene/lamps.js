// Every lamp of the town as a point that rays can aim at, in shop-local metres. The meshes are in shop.js.
// `power` scales the warm colour of the mood, `feast` lamps only burn once the lanterns are bought.
// A `tint` bends that colour, `night` lamps only burn by moonlight and leave the lake alone, see radiance.wgsl.
const lamp = (x, y, z, power, radius, feast = false, more = {}) => ({ x, y, z, power, radius, feast, ...more })
// Two large soft lights out over the water, like the glow that comes back from the lake. They let one read the
// faces and the planks in front, at a fraction of what the lanterns send.
const FILL = { night: true, tint: [-0.42, 0.02, 0.9] }

export function lamps() {
  const all = [lamp(1.35, 2.95, 5.85, 1, 0.31)] // the wash of light in front of the shop, as in V2
  for (const s of [-1, 1]) {
    all.push(lamp(s * 2.91, 2.8, 3.11, 0.2, 0.42), lamp(s * 2.26, 1.67, 2.62, 0.26, 0.3))
    for (const z of [6.87, 10.95, 17.22, 20.1]) all.push(lamp(s * 11.82, 1.36, z, 0.15, 0.4))
    for (const x of [5.5, 9.65]) all.push(lamp(s * x, 1.36, 22.45, 0.15, 0.4))
    for (const z of [20.57, 22.63]) all.push(lamp(s * 4.55, 2.64, z, 0.16, 0.36))
    for (let i = 0; i < 6; i++) all.push(lamp(s * (5.1 + 0.87 * i), 3.48 + 0.07 * (i - 2.5) ** 2, 5.84, 0.27, 0.32, true))
  }
  for (const x of [-1.3, 0, 1.3]) all.push(lamp(x, 2.69, 3.31, 0.07, 0.2))
  for (const x of [12.15, 14.9]) all.push(lamp(x, 2.58, 13.58, 0.17, 0.34))
  for (const z of [5.6, 9.5, 13.66]) all.push(lamp(-14.4, 1.36, z, 0.13, 0.4))
  for (const x of [-3.4, 3.6]) all.push(lamp(x, 2.3, 12.4, 0.72, 1.1, false, FILL))
  return all
}
