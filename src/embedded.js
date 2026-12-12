// Record a contact relative to the character at the instant the game accepts it.
// The renderer may only get the event after several more simulation ticks.
import * as T from 'three'
import { immersion } from './world.js'

const up = new T.Vector3(0, 1, 0)
const axis = new T.Vector3()
const point = new T.Vector3()
const forward = new T.Vector3()
const origin = new T.Vector3()
const ray = new T.Raycaster()
const nearest = new T.Vector3()
const query = new T.Vector3()
const tri = new T.Triangle()
const bound = new WeakMap()

export function contact(enemy, hit, mask, time) {
  const local = new T.Vector3(hit.x - enemy.x, hit.y + immersion(enemy), hit.z - enemy.z).applyAxisAngle(
    up,
    -enemy.dir,
  )
  const heading = new T.Vector3(hit.vx, hit.vy ?? 0, hit.vz)
  const offset = (Math.max(0, 1 - (hit.dist ?? 6) / 6) * 0.158) / Math.max(0.94, hit.dist ?? 6)
  heading.x -= offset * (hit.ox ?? 0)
  heading.y += offset
  heading.z -= offset * (hit.oz ?? 0)
  heading.normalize().applyAxisAngle(up, -enemy.dir)
  return { local, heading, mask, time }
}

// An envelope hit near a silhouette can miss the animated polygons. In that
// case project once onto the closest real triangle, never onto empty space.
function closestSurface(meshes, sample) {
  let best = Infinity,
    mesh
  for (const obj of meshes) {
    const g = obj.geometry
    if (!g.boundingBox) g.computeBoundingBox()
    obj.worldToLocal(query.copy(sample))
    if (g.boundingBox.distanceToPoint(query) > best * 1.2) continue
    const verts = g.attributes.position,
      index = g.index
    const n = index ? index.count : verts.count
    for (let i = 0; i < n; i += 3) {
      tri.setFromAttributeAndIndices(
        verts,
        index ? index.getX(i) : i,
        index ? index.getX(i + 1) : i + 1,
        index ? index.getX(i + 2) : i + 2,
      )
      tri.closestPointToPoint(query, nearest)
      nearest.applyMatrix4(obj.matrixWorld)
      const d = sample.distanceTo(nearest)
      if (d < best) {
        best = d
        mesh = obj
        point.copy(nearest)
      }
    }
  }
  return mesh
}

function bind(pin, model) {
  forward.copy(pin.heading).transformDirection(model.root.matrixWorld)
  origin.copy(pin.local).applyMatrix4(model.root.matrixWorld).addScaledVector(forward, -0.84)
  ray.set(origin, forward)
  ray.far = 2.55
  const meshes = pin.mask ? [model.mask] : model.surfaces
  const first = ray.intersectObjects(meshes, false)[0]
  let node
  if (first) {
    node = first.object
    point.copy(first.point)
  } else {
    node = closestSurface(meshes, origin.addScaledVector(forward, 1.04))
  }
  const localPoint = node.worldToLocal(point.clone())
  const localDir = node.worldToLocal(point.clone().add(forward)).sub(localPoint).normalize()
  const binding = { node, localPoint, localDir }
  bound.set(pin, binding)
  return binding
}

export function drawContacts(model, enemy, time, next) {
  if (!enemy.pins?.length || enemy.dead >= 1.52) return
  model.root.updateWorldMatrix(true, true)
  for (const pin of enemy.pins) {
    const { node, localPoint, localDir } = bound.get(pin) ?? bind(pin, model)
    point.copy(localPoint).applyMatrix4(node.matrixWorld)
    forward.copy(localDir).transformDirection(node.matrixWorld)
    // Both the brief vibration and settling pivot around the same contact.
    const age = Math.max(0, time - pin.time)
    const settle = 1 - Math.exp(-52 * age)
    const pulse = Math.exp(-age * 10.9) * Math.sin(age * 73)
    axis.set(-forward.z, 0, forward.x).normalize()
    forward.applyAxisAngle(axis, 0.086 * pulse).applyAxisAngle(up, -0.054 * pulse)
    const insertion = 0.018 + (pin.mask ? 0.163 : 0.205) * settle + 0.019 * pulse
    const obj = next('pin').root
    // As the cloth turns to ash, drop its wooden props to the water.
    // The mask remains solid longer, so it keeps its own attachments.
    const release = T.MathUtils.smoothstep(enemy.dead, node === model.mask ? 1.25 : 0.94, 1.415)
    const sink = T.MathUtils.smoothstep(enemy.dead, 1.405, 1.52)
    obj.position.copy(point).addScaledVector(forward, insertion - 0.535)
    if (release > 0) {
      const slope = Math.asin(T.MathUtils.clamp(forward.y, -1, 1))
      const yaw = Math.atan2(forward.x, forward.z)
      const angle = slope * (1 - release)
      const flat = Math.cos(angle)
      forward.set(Math.sin(yaw) * flat, Math.sin(angle), Math.cos(yaw) * flat)
      obj.position.y = T.MathUtils.lerp(obj.position.y, 0.039, release) - 0.14 * sink
    }
    obj.quaternion.setFromUnitVectors(up, forward)
  }
}
