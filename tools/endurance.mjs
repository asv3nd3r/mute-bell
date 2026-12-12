// Seed before importing the simulation. This exercises the game state without a graphics driver.
import assert from 'node:assert/strict'
let seed = 1
Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
const { Arena, pillars, numeral, maskPose, clamp } = await import('../src/world.js')
const { cos, sin, max, atan2, hypot } = Math
const dist = (a, b) => hypot(a.x - b.x, a.z - b.z)
function valid(a, r) {
  return (
    a.x >= -10.36 + r - 1e-4 &&
    a.x <= 10.36 - r + 1e-4 &&
    a.z >= -10.96 + r - 1e-4 &&
    a.z <= 14.34 - r + 1e-4 &&
    pillars.every((b) => (a.y || 0) >= b.h || dist(a, b) > b.r + r - 1e-4)
  )
}
function visible(a, b) {
  const x = b.x - a.x,
    z = b.z - a.z,
    den = x * x + z * z || 1
  return pillars.every((p) => {
    const d = clamp(((p.x - a.x) * x + (p.z - a.z) * z) / den, 0, 1)
    return p.h < 1 || hypot(p.x - a.x - d * x, p.z - a.z - d * z) > p.r + 0.03
  })
}
let cleared = 0,
  lastRest = 0,
  collected = 0,
  mostEnemies = 0
const game = new Arena((name, data) => {
  if (name === 'pickup') collected += data.gain
  if (name === 'rest') {
    cleared++
    assert.equal(game.wave, cleared)
    assert.equal(game.kills, (3 * cleared * (cleared + 1)) / 2 + 2 * cleared)
    lastRest = game.t
  }
})
const p = game.p,
  error = () => 0.012 * (Math.random() * 2 - 1)
const route = [
  { x: 8.3, z: 11.4 },
  { x: 8.3, z: -9.68 },
  { x: -8.3, z: -9.68 },
  { x: -8.3, z: 11.4 },
]
let corner = 0
while (!game.ended && cleared < 41) {
  assert(game.t - lastRest < 240, 'Wave took over four minutes')
  if (dist(p, route[corner]) < 1.35) corner = (corner + 1) % 4
  const distance = max(0.1, dist(p, route[corner])),
    dx = (route[corner].x - p.x) / distance,
    dz = (route[corner].z - p.z) / distance
  const live = game.enemies.filter((e) => !e.dead)
  mostEnemies = max(mostEnemies, live.length)
  const e = live.filter((e) => e.spawn > 0.5 && visible(p, e)).sort((a, b) => dist(a, p) - dist(b, p))[0]
  const fire = !!e && p.next <= 0 && p.ammo > 0
  if (fire) {
    const mask = maskPose(e)
    p.yaw = atan2(p.x - e.x, p.z - e.z) + error()
    p.pitch = atan2(mask.y - p.y - 1.67, max(1, dist(p, e) - mask.front)) + error() * 0.55
  }
  const s = sin(p.yaw),
    c = cos(p.yaw)
  game.tick(1 / 90, {
    forward: -dx * s - dz * c,
    right: dx * c - dz * s,
    fire,
    jump: false,
    dash: !!e && e.attack > 0.4 && dist(p, e) < 2.2 && p.dashCD <= 0,
  })
  assert(valid(p, 0.32))
  assert(p.hp >= 0 && p.hp <= 100 && p.ammo >= 0 && p.ammo <= 18)
  assert(game.shots.length < 12 && game.drops.length <= 42 && game.unborn >= 0)
  for (const x of game.enemies) assert(valid(x, x.r))
}
console.log({
  cleared,
  kills: game.kills,
  collected,
  mostEnemies,
  hp: p.hp,
  simulationSeconds: Math.round(game.t),
})
assert.equal(cleared, 41)
assert(collected > 0 && mostEnemies <= 14)
assert.equal(numeral(39), 'XXXIX')
assert.equal(numeral(40), '40')
