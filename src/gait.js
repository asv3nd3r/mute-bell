// Distance and time live in the 90 Hz simulation. The stride phase is shared
// by the camera, movement, footfalls and the water disturbance.
export const walkSpeed = 3.65
export const runSpeed = 6.0
const { PI, cos, min, max, exp } = Math
const smooth = (v) => {
  const t = min(1, max(0, v))
  return t * t * (3 - 2 * t)
}

// The first 34 ms bring the feet up to speed. Finish with a longer plant.
// Integrate over each tick, including a partial last tick.
export const dashDuration = 0.19
const push = 0.18,
  brake = 0.59
function area(t) {
  const integral = (v) => v * v * v * (1 - 0.5 * v)
  if (t < push) return push * integral(Math.max(t, 0) / push)
  if (t < brake) return t - push * 0.5
  return 0.5 * (1 + brake - push) - (1 - brake) * integral(Math.max(0, 1 - t) / (1 - brake))
}
export function surge(timeLeft, dt) {
  if (timeLeft <= 0 || dt <= 0) return 0
  const u = 1 - timeLeft / dashDuration
  return ((area(u + dt / dashDuration) - area(u)) * dashDuration) / dt
}

// Track the body's velocity in world space after sliding and collisions.
// The slower trace follows the centre of mass through stops and reversals.
export function balance(p, dt, vx, vz) {
  const a = 1 - exp(-dt * 21)
  const b = 1 - exp(-dt * 8.5)
  p.vx += (vx - p.vx) * a
  p.vz += (vz - p.vz) * a
  p.bodyX += (p.vx - p.bodyX) * b
  p.bodyZ += (p.vz - p.bodyZ) * b
}

export function freshGait() {
  return {
    speed: 0,
    vx: 0,
    vz: 0,
    bodyX: 0,
    bodyZ: 0,
    pace: 0,
    step: 0,
    run: 0,
    groundedSpeed: 0,
    footAge: 1,
    landing: 0,
    foot: 1,
    limp: 0,
    injury: 0,
    badLeg: 0,
  }
}

export function injure(p) {
  // Repeated blows extend one injury. Do not switch feet midway through
  // a weight transfer or multiply the speed penalty when surrounded.
  if (p.limp < 0.08) p.badLeg = p.side >= 0 ? 1 : -1
  p.injury = max(p.injury, min(8.5, 3.7 + 2.9 * p.force + 0.012 * (100 - p.hp)))
}

export function groundSpeed(p, dt, running) {
  p.run += ((running ? 1 : 0) - p.run) * (1 - exp(-dt * (running ? 5.7 : 8.2)))
  p.injury = max(0, p.injury - dt)
  p.limp = p.injury > 0 ? min(smooth(p.injury / 2.45), p.limp + dt * 6) : 0
  // A shortened push-off, a slow dragging swing, then a quick return to
  // the supporting foot. The phase slows down with the actual displacement.
  const dragged = (0.5 + 0.5 * p.badLeg * cos(p.pace + 1.02)) ** 2
  const burden = p.limp * (0.105 + 0.055 * p.run + (0.47 + 0.04 * p.run) * dragged)
  return (walkSpeed + (runSpeed - walkSpeed) * p.run) * (1 - burden)
}

export function land(p) {
  p.footAge = 0
  p.landing = 1
  // Avoid a second contact immediately after a landing.
  p.step = PI * Math.ceil((p.pace + 1.3) / PI)
}

export function footfall(p, dt, covered) {
  p.speed = covered / walkSpeed
  const gait = p.y === 0 && p.dash <= 0 ? p.speed : 0
  p.groundedSpeed += (gait - p.groundedSpeed) * (1 - exp(-dt * 16))
  // Spend less distance bearing weight on the sore leg.
  const transfer = 1 + 0.135 * p.limp * p.badLeg * Math.sin(p.pace)
  p.pace += (gait * dt * 6.8 * (1 + 0.205 * p.limp) * transfer) / (1 + 0.16 * p.run)
  if (p.pace <= p.step || gait <= 0.14) return
  p.footAge = 0
  p.landing = 0
  p.foot = cos(Math.floor(p.pace / PI) * PI) > 0 ? 1 : -1
  // Keep the foot index stable when a stick is moved very slowly.
  p.step = (Math.floor(p.pace / PI) + 1) * PI
  return p.limp > 0.13 && p.foot === p.badLeg ? 'scuff' : 'step'
}

export function limpPose(p) {
  // The pelvis sags as the weak foot takes weight. The shoulders catch up
  // a fraction later. The envelope fades to zero during a stop or a jump.
  const k = p.limp * min(1, p.groundedSpeed * 1.75)
  const buckle = 0.5 + 0.5 * p.badLeg * cos(p.pace - 0.34)
  const follow = 0.5 + 0.5 * p.badLeg * cos(p.pace - 0.75)
  return { sag: k * buckle * buckle, tip: p.badLeg * k * (follow * follow - 0.16), weight: k }
}
