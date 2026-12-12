// Pose in camera space. Nothing in this module writes to player input or simulation.
import { pillars, clamp } from './world.js'
const { sin, cos, abs, exp, min, max, hypot, tanh, sqrt } = Math
const unit = (x) => clamp(x, 0, 1)
const ease = (v) => {
  const x = unit(v)
  return x * x * (3 - 2 * x)
}
const approach = (x, to, k, dt) => x + (to - x) * (1 - exp(-k * dt))

// Exact solution for an underdamped spring with a constant target over dt.
// Angular displacement accumulates in the pointer handler. Its average rate
// over this interval is the input, so small movements survive high refresh rates.
class Spring {
  constructor(omega, damping) {
    this.x = this.v = 0
    this.a = omega * damping
    this.b = omega * sqrt(1 - damping * damping)
    this.k = omega * omega
  }
  follow(goal, dt) {
    const d = this.x - goal
    const f = exp(-this.a * dt)
    const u = cos(this.b * dt),
      w = sin(this.b * dt) / this.b
    this.x = goal + f * (d * u + (this.v + this.a * d) * w)
    this.v = f * (this.v * u - (this.k * d + this.a * this.v) * w)
    return this.x
  }
}

// Sweep a short volume along the right shoulder. The last portion of the
// reach fades out at its edge, including as the eye rises above low plinths.
function crowding(p, enemies) {
  const s = sin(p.yaw),
    c = cos(p.yaw),
    cp = cos(p.pitch)
  const x = p.x + 0.215 * c,
    z = p.z - 0.215 * s,
    y = 1.38 + p.y
  const fx = -s * cp,
    fz = -c * cp,
    fy = sin(p.pitch)
  const x1 = x + 1.16 * fx,
    z1 = z + 1.16 * fz
  let obstruction = max(abs(x1) - 9.95, z1 - 13.93, -10.55 - z1, 0.26 - y - 1.16 * fy)
  for (const list of [pillars, enemies])
    for (const ob of list) {
      if (ob.dead || ob.ghost || ob.spawn < 0.25) continue
      const dx = ob.x - x,
        dz = ob.z - z
      const u = clamp((fx * dx + fz * dz) / max(0.01, cp * cp), 0, 1.16)
      const gap = hypot(dx - u * fx, dz - u * fz) - (ob.r ?? 0.42)
      const top = ob.h ?? ob.height * ob.spawn
      const depth = min(0.39 - gap, top + 0.28 - y - u * fy, dx * fx + dz * fz + 0.14)
      obstruction = max(obstruction, list === enemies ? 0.72 * depth : depth)
    }
  return ease(obstruction / 0.68)
}

export class ViewMotion {
  constructor() {
    this.pan = new Spring(32, 0.57)
    this.tilt = new Spring(35, 0.6)
    this.twist = new Spring(20, 0.66)
    this.heave = new Spring(22, 0.62)
    this.sprint = new Spring(15, 0.82)
    this.close = new Spring(21, 0.81)
    this.brace = new Spring(21, 0.71)
    this.accel = new Spring(23, 0.68)
    this.strafe = new Spring(18, 0.76)
    this.dash = new Spring(26, 0.78)
    this.phase = -0.6
    this.rest = 0
    this.regrip = 1.05
    this.recovery = 0
    this.adjust = 0
    this.shot = 0
    this.grip = 0.22
    this.exertion = 0
  }
  update(world, dt, h, kick, alarm, shake) {
    const p = world.p,
      t = world.t
    const duration = max(0.001, dt)
    const dx = ((this.lastYaw ?? p.yaw) - p.yaw) * cos(0.65 * p.pitch)
    const dy = p.pitch - (this.lastPitch ?? p.pitch)
    this.lastYaw = p.yaw
    this.lastPitch = p.pitch
    const horizontal = clamp(dx / duration, -11, 11)
    const vertical = clamp(dy / duration, -9, 9)
    const pan = tanh(this.pan.follow(horizontal, dt) * 0.255)
    const tilt = tanh(this.tilt.follow(vertical, dt) * 0.32)
    const twist = tanh(this.twist.follow(horizontal, dt) * 0.28)

    // Roll the shoulder into a strafe, then let the wrist finish on a
    // differently timed arc. Actual movement goes to zero against a wall.
    const c = cos(p.yaw),
      s = sin(p.yaw)
    const side = this.strafe.follow(tanh((p.vx * c - p.vz * s) / 4.2), dt)
    const brake = this.accel.follow(tanh(((p.vz - p.bodyZ) * c + (p.vx - p.bodyX) * s) / 2.7), dt)
    const snap = tanh(((p.vx - p.bodyX) * c - (p.vz - p.bodyZ) * s) / 3.6)
    const air = clamp((p.y - (this.lastY ?? p.y)) / duration, -5.6, 5.6)
    this.lastY = p.y
    const lift = this.heave.follow(air * 0.19, dt)
    const dash = this.dash.follow(unit((hypot(p.vx, p.vz) - 6) / 7), dt)
    const near = this.close.follow(crowding(p, world.enemies), dt)
    const load = unit(p.groundedSpeed * 0.81)
    const stride = load * (1 - 0.4 * p.limp)
    this.shot = max(kick, this.shot - dt * 1.62)
    const ready = ease(this.shot * 4)
    const run = this.sprint.follow(p.run * load * (1 - 0.51 * p.limp) * (1 - 0.84 * ready), dt)
    const tense = this.brace.follow(unit(0.6 * alarm + 0.6 * p.fear + 0.55 * ready + 0.46 * near), dt)
    const effort = max(0.44 * stride, run, dash, p.fear)
    this.exertion = approach(this.exertion, effort, effort > this.exertion ? 2.6 : 0.65, dt)
    const breath = this.exertion
    this.phase += dt * (1.7 + 1.76 * breath + 0.15 * sin(t * 1.1))
    const inhale = (sin(this.phase) - 0.17 * cos(2 * this.phase + 0.6)) * (1 + 0.56 * breath)
    const exhale = sin(this.phase - 0.83 + 0.15 * sin(t * 0.83))

    // An occasional flex, with a brief preparatory dip and a slower release.
    // Interrupt it smoothly on contact, locomotion or a new action.
    const busy = max(load, alarm, p.fear, ready, abs(pan), abs(tilt))
    if (busy > 0.4) this.rest = 0
    else this.rest += dt
    if (this.rest > this.regrip) {
      this.recovery = 1
      this.rest = 0
      this.regrip = 3.6 + 1.8 * (0.5 + 0.5 * sin(t * 4.73))
    }
    this.recovery = max(0, this.recovery - dt * (busy > 0.4 ? 4.4 : 1.44))
    const u = 1 - this.recovery
    const flex = ease(u / 0.37) * ease((1 - u) / 0.58)
    this.adjust = approach(this.adjust, flex * (1 - unit(busy)), 20, dt)
    const adjust = this.adjust
    const reflex = p.force * exp(-p.stunTime * 6) * sin(p.stunTime * 22) * p.side
    const startle = h.jerk * p.shoulder
    this.grip = approach(
      this.grip,
      unit(0.23 + 0.39 * tense + 0.3 * run + 0.45 * kick + 0.19 * abs(pan) + 0.36 * adjust + 0.47 * dash),
      23,
      dt,
    )
    const w = p.pace - 0.46
    const drift = (sin(w) + 0.15 * sin(2 * w + 0.1)) * stride
    const contact = (sin(2 * w - 0.54) + 0.18 * cos(w - 0.12)) * stride
    const dip = sin(2 * w + 0.37) * stride
    const landing = p.landing * exp(-p.footAge * 12) * sin(27 * p.footAge)
    const magnitude = shake ? 1 : 0.36
    const step = shake ? 1 : 0.16
    const relax = 1 - unit(tense + 0.68 * run)
    // Units are metres and radians. Rotation is applied about the shoulder
    // by the renderer, never about the camera's optical centre.
    const x =
      -0.048 * run -
      0.043 * near +
      magnitude * (-0.025 * pan - 0.023 * side - 0.018 * snap + 0.011 * adjust) +
      step * (0.006 * exhale + 0.019 * drift - 0.021 * h.tip - 0.042 * reflex - 0.024 * startle)
    const y =
      -0.021 * relax -
      0.031 * run -
      0.028 * near +
      0.009 * tense +
      magnitude * (-0.023 * tilt - 0.033 * lift + 0.013 * brake - 0.029 * dash + 0.013 * adjust) +
      step *
        (0.0075 * inhale +
          0.012 * contact -
          0.026 * h.sag -
          0.024 * landing -
          0.012 * h.shock +
          0.096 * h.drop)
    const z =
      0.021 * relax +
      0.019 * run +
      0.073 * near +
      0.038 * dash +
      magnitude * (0.015 * abs(pan) + 0.035 * brake - 0.015 * lift + 0.023 * adjust) +
      step * (0.006 * exhale + 0.012 * dip + 0.026 * h.sag + 0.029 * abs(reflex))
    const yaw =
      0.122 * run +
      0.132 * near -
      0.023 * relax +
      magnitude * (0.137 * pan + 0.031 * side + 0.032 * snap + 0.043 * adjust) +
      step * (-0.009 * exhale - 0.016 * drift - 0.42 * h.yaw - 0.042 * reflex)
    const pitch =
      -0.032 * relax -
      0.036 * run +
      0.159 * near +
      0.012 * tense +
      magnitude * (-0.106 * tilt - 0.048 * lift - 0.046 * brake - 0.051 * dash + 0.045 * adjust) +
      step * (0.011 * inhale + 0.018 * dip - 0.055 * landing - 0.095 * h.sag - 0.4 * h.pitch)
    const roll =
      -0.254 * run -
      0.24 * near +
      0.041 * relax +
      magnitude * (-0.104 * twist + 0.095 * side - 0.045 * snap + 0.144 * adjust - 0.079 * dash) +
      step * (0.014 * exhale + 0.039 * drift - 0.64 * h.roll - 0.079 * reflex - 0.044 * h.tip)
    return {
      x: clamp(x, -0.137, 0.095),
      y: clamp(y, -0.104, 0.078),
      z: clamp(z, -0.066, 0.119),
      yaw: clamp(yaw, -0.2, 0.32),
      pitch: clamp(pitch, -0.17, 0.236),
      roll: clamp(roll, -0.485, 0.31),
      gesture: { grip: this.grip, tension: unit(tense), run: unit(run), sway: pan, lift: tilt, adjust },
    }
  }
}
