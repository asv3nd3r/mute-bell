import assert from 'node:assert/strict'
import * as T from 'three'
import { contact, drawContacts } from '../src/embedded.js'
import { Arena, refillTime } from '../src/world.js'

const dt = 1 / 90
const off = { forward: 0, right: 0 }
const events = []
const g = new Arena((n) => events.push(n))
g.enemies.length = 0
g.timer = 80
g.phase = 'rest'
g.p.ammo = 3

const down = { ...off, fire: true }
const count = (event) => events.filter((name) => name === event).length
function advance(ticks, input = off) {
  for (let i = 0; i < ticks; i++) g.tick(dt, input)
}
advance(117, down)
assert.equal(count('shoot'), 1)
assert.equal(count('refill'), 1)
assert.equal(g.p.ammo, 2)
advance(1)
advance(1, down)
advance(5)
advance(84, down) // too early, holding through readiness must not retry
assert.equal(count('shoot'), 2)
advance(1)
advance(80, down)
assert.equal(g.p.ammo, 0)
assert.equal(count('refill'), 2)
g.stash(g.p.x, g.p.z, 2)
advance(1, down)
assert.equal(g.p.next, refillTime)
advance(58, down)
assert.equal(g.p.ammo, 2)
assert.equal(count('refill'), 3)
advance(1)
advance(1, down)
advance(34)
advance(1, down) // distinct press in the last 120 ms, released before ready
advance(6)
assert.equal(g.p.ammo, 1)
advance(1)
assert.equal(g.p.ammo, 0)
assert.equal(count('shoot'), 5)
assert.equal(count('refill'), 4)
advance(48)
advance(1, down)
assert.equal(count('empty'), 1)
g.rescue = dt
advance(100, down)
assert.equal(g.p.ammo, 2)
assert.equal(count('empty'), 1)
assert.equal(count('refill'), 5)
advance(1)
g.p.next = 0.08
advance(1, down)
g.cancelFire()
advance(25)
assert.equal(g.p.ammo, 2)
g.p.next = 0.08
advance(1, down)
g.reset()
advance(3)
assert(g.p.next <= 0 && g.p.ammo === 12)
console.log('Single presses, held buttons, early click, pickup, rescue, pause and restart OK')

const up = new T.Vector3(0, 1, 0)
const root = new T.Group(),
  body = new T.Group()
root.add(body)
body.scale.set(1.54, 1.24, 1.24)
const torso = new T.Mesh(new T.BoxGeometry(1, 1, 1)),
  mask = new T.Mesh(new T.BoxGeometry(0.4, 0.4, 0.4))
body.add(torso, mask)
torso.position.y = 0.85
mask.position.set(0, 1.65, 0.33)
const model = { root, mask, surfaces: [torso, mask] }
const enemy = { x: 0, z: 0, dir: 0, height: 2.8, spawn: 1, dead: 0, pins: [] }
for (const [x, y, crit] of [
  [0.29, 1.1, false],
  [-0.24, 1.24, false],
  [0.06, 2.04, true],
  [1.01, 1.19, false],
]) {
  enemy.pins.push(contact(enemy, { x, y, z: 0.72, vx: 0, vy: 0, vz: -1 }, crit, 0))
}
const objects = enemy.pins.map(() => new T.Group())
let n
const draw = (time) => {
  n = 0
  drawContacts(model, enemy, time, () => ({ root: objects[n++] }))
}
draw(0.55)
assert.equal(n, 4)
const anchors = objects.map((obj, i) => {
  const node = i === 2 ? mask : torso
  const axis = up.clone().applyQuaternion(obj.quaternion)
  assert(axis.z < -0.999)
  const hit = obj.position.clone().addScaledVector(axis, i === 2 ? 0.354 : 0.312)
  node.worldToLocal(hit)
  const bounds = new T.Box3().setFromBufferAttribute(node.geometry.attributes.position)
  assert(bounds.distanceToPoint(hit) < 0.001)
  if (i < 3) assert(Math.abs(hit.z - bounds.max.z) < 0.001)
  if (i === 3) assert(Math.abs(hit.x - bounds.max.x) < 0.001)
  return { hit, node }
})
assert(anchors[0].hit.x > 0 && anchors[1].hit.x < 0)
// Exercise non-uniform scale and two different child transforms. Neither
// the local direction nor the point may be aliased to a shared scratch vector.
for (let i = 0; i < 48; i++) {
  root.position.set(0.21 * i, 0, -0.2 * i)
  root.rotation.y = -0.052 * i
  torso.rotation.x = -i * 0.029
  mask.rotation.z = i * 0.021
  mask.rotation.y = i * 0.025
  draw(0.76 + i / 90)
  for (const [id, obj] of objects.entries()) {
    const { node, hit } = anchors[id]
    const approx = obj.position
      .clone()
      .addScaledVector(up.clone().applyQuaternion(obj.quaternion), id === 2 ? 0.354 : 0.312)
    assert(node.worldToLocal(approx).distanceTo(hit) < 0.001)
  }
}
enemy.dead = 1.41
draw(2.22)
assert(objects.every((o) => o.position.y < 0.05))
enemy.dead = 1.54
draw(2.38)
assert.equal(n, 0)
console.log('Independent mask and body contacts, fallback on a silhouette, rotation, fall and cleanup OK')
