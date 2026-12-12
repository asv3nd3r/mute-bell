import { limpPose } from './gait.js'
// The simulation owns the timing. A frightened player never loses mouse input,
// and rendering twice between physics steps cannot retrigger a reaction.
const { sin, cos, exp, hypot, abs, min, max } = Math
const unit = (v) => min(1, max(0, v))
const smooth = (x) => {
  const k = unit(x)
  return k * k * (3 - 2 * k)
}
const bell = (x, width) => exp(-((x / width) ** 2))

export function rested() {
  return { frightTime: 12, fright: 0, shoulder: 1, fear: 0 }
}

export function senseDanger(game, dt, clear) {
  const p = game.p
  p.frightTime = min(12, p.frightTime + dt)
  const combat = game.phase === 'fight'
  let crowd = 0,
    strongest = 0,
    shoulder = 1,
    threat
  for (const e of game.enemies) {
    if (e.dead || e.ghost || e.spawn <= 0) continue
    const dx = e.x - p.x,
      dz = e.z - p.z,
      d = hypot(dx, dz)
    const first = e.lead && !e.interrupted
    const heavy = e.type === 'warden'
    // Time the first reaction to the mask breaking the surface. Approaching
    // enemies get a single chance to startle again when they lunge.
    const rising = e.opened && !e.revealed && e.spawn >= (first ? 0.28 : 0.39)
    if (rising) e.revealed = true
    if (d > 14 || (e.ambush && !combat)) continue
    const rushing = combat && e.rush > 0.43 && d < (heavy ? 5.8 : 4.25)
    const attacking = combat && e.attack > 0 && e.attack < 0.22
    const lunge = (rushing || attacking) && !e.startled
    if (lunge) e.startled = true
    if (!clear(p, e)) continue
    const front = -(sin(p.yaw) * dx + cos(p.yaw) * dz) / (d || 1)
    const side = (cos(p.yaw) * dx - sin(p.yaw) * dz) / (d || 1)
    const closeness = unit(1 - d / 7.5)
    crowd += closeness * min(1, e.spawn * 2) * (heavy ? 0.58 : 0.36) * (rushing ? 1.4 : 1)
    if (!rising && !lunge) continue
    const startling = rising && (first || d < (heavy ? 13 : 9.4))
    if (!startling && !lunge) continue
    const strength =
      rising && first
        ? 1
        : unit(
            0.38 + 0.35 * closeness + (heavy ? 0.21 : 0) + (front < 0.27 ? 0.18 : 0) + (lunge ? 0.11 : 0),
          )
    if (strength > strongest) {
      strongest = strength
      shoulder = (abs(side) < 0.08 ? -p.shoulder : Math.sign(side)) * (0.71 + 0.29 * abs(side))
      threat = e
    }
  }
  if (threat && p.hp > 0 && p.frightTime > 4.65 && p.stunTime > 0.82 && !game.collapse && p.dash <= 0) {
    p.fright = strongest
    p.frightTime = 0
    p.shoulder = shoulder
    game.emit('flinch', { x: threat.x, z: threat.z, amount: 0.52 + 0.48 * strongest })
  }
  const low = unit((48 - p.hp) / 42)
  const surge = p.fright * exp(-p.frightTime * 1.26)
  const danger = unit(
    0.47 * min(1, crowd) +
      0.92 * surge +
      0.37 * low +
      (game.collapse ? 0.27 : 0) +
      0.72 * exp(-p.stunTime * 2.6),
  )
  p.fear += (danger - p.fear) * (1 - exp(-dt * (danger > p.fear ? 13.5 : 2.1)))
}

// Heading, line of sight and eye position are evaluated identically for the
// camera and the game. All oscillators depend on stride or elapsed time.
export function headPose(p, impact) {
  const u = p.frightTime
  const blink = p.fright * (bell(u - 0.127, 0.088) + 0.29 * bell(u - 0.345, 0.085)) * smooth(u / 0.063)
  const hit = bell(p.stunTime - 0.111, 0.112) * smooth(p.stunTime / 0.057)
  const stride = cos(p.pace),
    contact = sin(2 * p.pace - 0.62)
  const jog = p.groundedSpeed
  const run = p.run
  const step = exp(-p.footAge * 15) * sin(37 * p.footAge)
  const weak = p.foot === p.badLeg && !p.landing
  const load = limpPose(p)
  const footing = step * (jog * (1 + p.limp * (weak ? -0.65 : 0.23)) + 0.95 * p.landing)
  const strength = p.react ? smooth((p.stunTime - 0.12) / 0.24) : 0
  const startle = strength * p.fright * (1 - exp(-u * 46)) * exp(-u * 6.6)
  const jerk = startle * (cos(u * 15.2) + 0.16 * sin(u * 37))
  const side = p.shoulder
  const sag = strength * load.sag,
    tip = strength * load.tip
  const sway = strength * jog * (1 - 0.43 * p.limp)
  const shock = strength * footing
  const tilt = sin(p.pace + 0.43)
  const right = cos(p.yaw),
    back = sin(p.yaw)
  const bank = strength * Math.tanh((right * p.bodyX - back * p.bodyZ) / 4.9)
  const brake = strength * Math.tanh(((p.vx - p.bodyX) * back + (p.vz - p.bodyZ) * right) / 3.2)
  const lean = 0.032 * bank + sway * (0.021 + 0.008 * run) * tilt + 0.037 * side * jerk + 0.056 * tip
  const drop =
    impact.drop +
    sway * (0.026 + 0.016 * run) * contact -
    0.043 * shock -
    0.145 * jerk -
    0.134 * sag -
    0.026 * strength * load.weight
  const yaw =
    impact.yaw + 0.115 * side * jerk + 0.009 * tip + sway * (0.0037 * stride + 0.0023 * sin(3.07 * p.pace))
  const pitch =
    impact.pitch +
    0.012 * brake +
    0.103 * jerk +
    0.014 * startle * sin(u * 42) +
    sway * (0.006 + 0.0025 * run) * contact -
    0.018 * shock -
    0.031 * sag
  const roll =
    impact.roll -
    0.026 * bank +
    0.12 * side * startle * sin(16 * u + 0.34) +
    sway * (0.012 + 0.0055 * run) * tilt +
    0.009 * shock * stride -
    0.065 * tip
  const breath = unit((0.32 + run * 0.38) * jog)
  const strain = unit(0.46 * abs(footing) + 0.46 * breath)
  const blur = unit(0.97 * blink + 0.82 * hit + 0.25 * strain + 0.054 * run * jog + 0.065 * p.fear)
  return { yaw, pitch, roll, drop, lean, blur, jerk, blink, shock, sag, tip }
}
