import assert from 'node:assert/strict'
import { Arena, impactView } from '../src/world.js'
import { headPose } from '../src/senses.js'
import { ViewMotion } from '../src/viewmotion.js'
import { dashDuration, surge } from '../src/gait.js'

const hzList = [30, 60, 90, 120, 165]
const scene = () => {
  const a = new Arena(() => {})
  a.enemies.length = 0
  a.phase = 'rest'
  a.timer = 120
  return a
}
const draw = (arms, g, dt, shake = true) => {
  const before = { ...g.p }
  const pose = arms.update(g, dt, headPose(g.p, impactView(g.p)), 0, 0, shake)
  assert.deepEqual(g.p, before)
  const { gesture, ...transform } = pose
  assert(Object.values(transform).every(Number.isFinite))
  assert(Object.values(gesture).every((x) => Number.isFinite(x) && Math.abs(x) <= 1))
  return pose
}
function sweep(hz, dir, shake) {
  const g = scene(),
    m = new ViewMotion()
  const dt = 1 / hz
  draw(m, g, 0, shake)
  const frames = []
  // A single turn with a hard stop at 200 ms, shared across refresh rates.
  for (let i = 1; i <= hz; i++) {
    g.t = i * dt
    g.p.yaw = -dir * 3 * Math.min(0.2, g.t)
    frames.push(draw(m, g, dt, shake))
  }
  return frames
}
const samples = []
for (const hz of hzList) {
  const right = sweep(hz, 1, true),
    left = sweep(hz, -1, true),
    soft = sweep(hz, 1, false)
  const n = hz / 5 - 1
  const amount = right[n].yaw - left[n].yaw
  assert(amount > 0.15 && amount < 0.21)
  assert(right[n].x < left[n].x && right[n].roll < left[n].roll)
  assert(Math.abs(soft[n].yaw) < Math.abs(right[n].yaw))
  assert(right.slice(n).some((p) => p.gesture.sway < -0.03))
  const spring = right.map((p) => p.gesture.sway)
  const end = spring.findLastIndex((x) => Math.abs(x) > 0.02)
  assert(end / hz - 0.2 < 0.27)
  assert(Math.abs(spring.at(-1)) < 1e-5)
  samples.push({ hz, turn: +amount.toFixed(5), settle: Math.round(1000 * ((end + 2) / hz - 0.2)) })
  const d = 1 / hz
  let distance = 0
  for (let v = dashDuration; v > 0; v -= d) distance += surge(v, d) * 20.8 * d
  assert(Math.abs(distance - 2.78616) < 0.001)
}
assert(Math.max(...samples.map((q) => q.turn)) - Math.min(...samples.map((q) => q.turn)) < 0.001)
console.log('Shoulder lag, return below 2% (ms), identical input across rates', samples)

const g = scene(),
  arms = new ViewMotion(),
  dt = 1 / 90,
  still = { forward: 0, right: 0 }
const tick = (key = still) => {
  g.tick(dt, key)
  return draw(arms, g, dt)
}
let adjusted = 0
for (let i = 0; i < 210; i++) adjusted = Math.max(adjusted, tick().gesture.adjust)
assert(adjusted > 0.8)
let running
for (let i = 0; i < 85; i++) running = tick({ ...still, forward: 1, sprint: true })
assert(running.gesture.run > 0.88 && running.roll < -0.19)
tick({ ...still, jump: true })
for (let i = 0; i < 12; i++) tick()
assert(arms.heave.x > 0.3)
for (let i = 0; i < 50; i++) tick()
assert(g.p.landing && arms.heave.x < -0.36)
for (let i = 0; i < 94; i++) tick()
assert(Math.abs(arms.heave.x) < 0.001 && Math.abs(arms.accel.x) < 0.001)
for (let i = 0; i < 60; i++) tick({ ...still, right: 1 })
assert(arms.strafe.x > 0.6)
for (let i = 0; i < 60; i++) tick({ ...still, right: -1 })
assert(arms.strafe.x < -0.6)
for (let i = 0; i < 130; i++) tick()
g.p.x = 5.1
g.p.z = 1.32
for (let i = 0; i < 100; i++) tick({ ...still, forward: 1 })
assert(arms.close.x > 0.9 && Math.abs(g.p.vz) < 0.01)
g.p.yaw = Math.PI
for (let i = 0; i < 75; i++) tick()
assert(arms.close.x < 0.01)
console.log('Idle adjustment, run, lift, landing, change of direction and pillar clearance OK')
