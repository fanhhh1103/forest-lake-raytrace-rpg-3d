// Hangs meshes on joints. A vertex of 40 bytes keeps four joints at byte 32 and their weights at byte 36.
import { Vector3 } from 'three'

const STRIDE = 40

// Puts several meshes into one, each at its own place. All follow joint 0 unless they name another.
export function join(list) {
  const total = list.reduce((sum, { mesh }) => sum + mesh.vertices.byteLength, 0)
  const vertices = new ArrayBuffer(total)
  const bytes = new Uint8Array(vertices)
  const indices = []
  const v = new Vector3()
  let at = 0
  for (const { mesh, matrix } of list) {
    bytes.set(new Uint8Array(mesh.vertices), at)
    const count = mesh.vertices.byteLength / STRIDE
    if (matrix) {
      const [floats, small] = [new Float32Array(vertices, at), new Int8Array(vertices, at)]
      for (let i = 0; i < count; i++) {
        v.set(floats[i * 10], floats[i * 10 + 1], floats[i * 10 + 2]).applyMatrix4(matrix).toArray(floats, i * 10)
        const n = i * STRIDE + 12
        v.set(small[n], small[n + 1], small[n + 2]).transformDirection(matrix)
        small[n] = v.x * 127; small[n + 1] = v.y * 127; small[n + 2] = v.z * 127
      }
    }
    for (const index of mesh.indices) indices.push(index + at / STRIDE)
    at += mesh.vertices.byteLength
  }
  const whole = still({ vertices, indices: Uint32Array.from(indices) })
  at = 32
  for (const { mesh, joint = 0 } of list) for (const end = at + mesh.vertices.byteLength; at < end; at += STRIDE) bytes[at] = joint
  return whole
}

// The whole mesh follows one joint.
export function still(mesh) {
  const bytes = new Uint8Array(mesh.vertices)
  for (let at = 0; at < bytes.length; at += STRIDE) {
    bytes[at + 32] = 0
    bytes[at + 36] = 255
  }
  return mesh
}

// Joints lie at `places` along one axis. Every vertex follows the two around it.
export function bySpine(mesh, places, axis) {
  const bytes = new Uint8Array(mesh.vertices)
  const floats = new Float32Array(mesh.vertices)
  for (let at = 0; at < bytes.length; at += STRIDE) {
    const value = floats[at / 4 + axis]
    let k = 0
    while (k < places.length - 2 && places[k + 1] < value) k++
    const t = Math.min(1, Math.max(0, (value - places[k]) / (places[k + 1] - places[k])))
    bytes[at + 32] = k
    bytes[at + 33] = k + 1
    bytes[at + 37] = Math.round(t * 255)
    bytes[at + 36] = 255 - bytes[at + 37]
  }
  return mesh
}
