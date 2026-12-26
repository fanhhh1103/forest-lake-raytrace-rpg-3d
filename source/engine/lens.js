// A camera with a real lens that circles a point. Every ray, shadow and mirror image follows from what
// `project` returns, so any angle is as good as any other.

export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

export function viewBasis(yaw, pitch) {
  const [sin, cos, rise, run] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)]
  return {
    right: [cos, 0, -sin],
    up: [-sin * rise, run, -cos * rise],
    toEye: [sin * run, rise, cos * run],
  }
}

export class Lens {
  target = [0, 0, 0] // what the camera looks at, in metres
  yaw = 0 // radians, 0 looks north from the south (positive z)
  pitch = 0.6 // radians above the horizon
  distance = 28 // metres from the target to the eye
  fov = 0.56 // radians from top to bottom

  get basis() {
    return viewBasis(this.yaw, this.pitch)
  }

  // Turns a direction on screen, right and up, into one on the ground, x and z.
  toGround([right, up]) {
    const [sin, cos] = [Math.sin(this.yaw), Math.cos(this.yaw)]
    return [cos * right - sin * up, -sin * right - cos * up]
  }

  project(width, height) {
    const basis = this.basis
    const { target, distance } = this
    const eye = target.map((value, i) => value + basis.toEye[i] * distance)
    const focal = height / 2 / Math.tan(this.fov / 2)
    return {
      ...basis, eye, focal, width, height, distance, target: [...target],
      tanX: width / 2 / focal, tanY: height / 2 / focal,
      near: Math.max(0.12, Math.min(0.4, distance * 0.03), distance - 130),
    }
  }
}

// Pixels from the top left corner and the distance along the axis.
export function toScreen({ right, up, toEye, eye, focal, width, height }, point) {
  const offset = point.map((value, i) => value - eye[i])
  const away = -dot(offset, toEye)
  const scale = focal / Math.max(away, 1e-3)
  return [width / 2 + dot(offset, right) * scale, height / 2 - dot(offset, up) * scale, away]
}
