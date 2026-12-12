import * as T from 'three'

const { exp, sqrt } = Math
const { smoothstep } = T.MathUtils
const V = T.Vector3

// A standalone foreground preview can run before the room is built.
// These are just sampling positions, never extra lights in the scene.
function previewLights() {
  const points = []
  function source(x, y, z, color, intensity, distance, decay) {
    points.push({
      position: new V(x, y, z),
      color: new T.Color(color),
      intensity,
      distance,
      decay,
      visible: true,
    })
  }
  for (const sign of [-1, 1]) {
    source(sign * 2.212, 1.331, 7.686, 0xffbf78, 0.36, 3.25, 1.64)
    for (const z of [-8, 0, 8]) source(sign * 3.94, 1.32, z + 0.34, 0xff9946, 1, 4.5, 1.65)
  }
  source(-8, 4.711, 3.224, 0x729cc0, 8.05, 7.37, 1.39)
  return points
}

// A soft penumbra behind the three pairs of piers. Project the line from
// the hand to the glass on the floor. The columns extend past all windows.
function transmission(x, z, dx, dz) {
  const inv = 1 / (dx * dx + dz * dz + 0.001)
  let cover = 0
  for (let i = -1; i <= 1; i += 2) {
    const u = 5.1 * i - x
    for (let j = -8; j <= 8; j += 8) {
      const v = j - z
      const t = (u * dx + v * dz) * inv
      if (t <= 0 || t >= 1) continue
      const d = Math.abs(u * dz - v * dx) * sqrt(inv)
      const penumbra = 0.34 + 1.76 * t
      cover = Math.max(cover, 1 - smoothstep(d, 0.96 - penumbra, 0.96 + penumbra))
    }
  }
  return 1 - 0.69 * cover
}

// The foreground has a separate camera. Collapse the room's irradiance into
// its existing warm key, cold rim and hemisphere, in world space. Only the
// final rotation is in camera space, so highlights track a turn without lag.
export function handLighting(scene, worldScene = null) {
  const sky = scene.children.find((o) => o.isHemisphereLight)
  const keys = scene.children.filter((o) => o.isDirectionalLight)
  const warm = keys.find((l) => l.color.r > l.color.b)
  const cold = keys.find((l) => l !== warm)
  if (!warm || !cold || !sky) return () => {}

  const room = worldScene?.getObjectByName('Собор')
  const fixtures = room?.children || []
  const moon = fixtures.find((o) => o.isDirectionalLight && o.position.z < 0)
  const fill = fixtures.find((o) => o.isDirectionalLight && o !== moon)
  const dome = fixtures.find((o) => o.isHemisphereLight)
  const points = room ? fixtures.filter((o) => o.isPointLight) : previewLights()
  let flash, impact

  const glass = new V(0, 9.5, -14.7)
  const rear = warm.position.clone().normalize()
  const warmBase = warm.color.clone(),
    coldBase = cold.color.clone()
  const earth = sky.groundColor.clone(),
    skyBase = sky.color.clone()
  const warmAim = new V(),
    coldAim = new V(),
    delta = new V(),
    probe = new V()
  const warmAxis = new V(),
    coldAxis = new V()
  const amber = new T.Color(),
    blue = new T.Color(),
    bounce = new T.Color()
  const warmTint = new T.Color(),
    coldTint = new T.Color()
  const skyTint = new T.Color(),
    floorTint = new T.Color()
  const orientation = new T.Quaternion(),
    head = new T.Euler(0, 0, 0, 'YXZ')
  const previous = new V()
  let warmLevel = 0,
    coldLevel = 0,
    skyLevel = 0,
    warmMass = 0,
    lastTime = Infinity

  return function update(p, t, dt, alarm = 0, flashTime = 0, impactFlash = 0) {
    orientation.setFromEuler(head.set(p.pitch, p.yaw, 0))
    probe.set(0.27, -0.22, -0.56).applyQuaternion(orientation)
    probe.x += p.x
    probe.y += 1.67 + p.y
    probe.z += p.z
    orientation.invert()
    const reset = t < lastTime || previous.distanceToSquared(probe) > 6.25
    const ease = reset ? 1 : 1 - exp(-16 * dt)
    previous.copy(probe)
    lastTime = t

    // Broad stained glass and distant reflected fire remain visible where
    // individual flames are too far away to contribute to the highlights.
    delta.subVectors(glass, probe)
    const open = transmission(probe.x, probe.z, delta.x, delta.z)
    const aisle = 1 - smoothstep(Math.abs(probe.x), 3, 9)
    const daylight = (moon?.intensity ?? 1.47) / 1.47
    const reflected = (fill?.intensity ?? 0.61) / 0.61
    coldAim
      .copy(delta)
      .normalize()
      .multiplyScalar(0.71 * open)
    if (moon) coldAim.addScaledVector(moon.position, 0.29 / moon.position.length())
    warmAim.copy(rear).multiplyScalar(0.235 * reflected)
    amber.copy(warmBase).multiplyScalar(0.18)
    blue.copy(coldBase).multiplyScalar(0.84)
    let fire = 0,
      side = 0

    // Read the very same lights as the masonry, including their travelling
    // blackout after the toll. Soften the point falloff over a palm's width.
    for (const light of points) {
      const radius = light.distance
      delta.subVectors(light.position, probe)
      const d2 = delta.lengthSq()
      if (d2 >= radius * radius || !light.visible || light.intensity <= 0) continue
      const r2 = d2 / (radius * radius)
      const power = (light.intensity * (1 - r2 * r2) ** 2) / (0.46 + d2) ** (light.decay * 0.5)
      delta.multiplyScalar(power / sqrt(0.22 + d2))
      if (light.color.r > light.color.b) {
        warmAim.add(delta)
        amber.add(bounce.copy(light.color).multiplyScalar(power))
        fire += power
      } else {
        coldAim.add(delta)
        blue.add(bounce.copy(light.color).multiplyScalar(power))
        side += power
      }
    }

    const flame = fire / (0.8 + fire)
    const shaft = side / (0.64 + side)
    const sun = daylight * (0.56 + open * (0.75 + 0.48 * aisle))
    const warmTarget = 0.92 * reflected + 2.68 * flame
    const coldTarget = sun + 1.65 * shaft
    warmLevel += (warmTarget - warmLevel) * ease
    coldLevel += (coldTarget - coldLevel) * ease
    warmAxis.lerp(warmAim, ease)
    coldAxis.lerp(coldAim, ease)
    warmMass += (0.235 * reflected + fire - warmMass) * ease
    warmTint.lerp(amber.multiplyScalar(1 / (0.18 + fire)), ease)
    coldTint.lerp(blue.multiplyScalar(1 / (0.84 + side)), ease)

    // When a flame passes very close or lies opposite another source,
    // transfer the unfocused part into the hemisphere. A single hard key
    // would flip its specular highlight as the resultant vector crosses zero.
    const focus = smoothstep(warmAxis.length() / (warmMass + 0.001), 0.04, 0.65)
    const diffuse = warmLevel * (1 - focus) * 0.5

    // Brief events follow their own envelopes, independent of candle easing.
    if (flashTime > 0) flash ??= worldScene?.children.find((o) => o.isPointLight && o.distance === 6)
    if (impactFlash > 0) impact ??= worldScene?.children.find((o) => o.isPointLight && o.distance === 3.4)
    const pulse = 16 * flashTime
    const hit = impactFlash * 7 * (impact ? 1 - smoothstep(impact.position.distanceTo(probe), 0.4, 4.5) : 0)
    delta.copy(warmAxis)
    if (pulse > 0 && flash)
      delta.addScaledVector(warmAim.subVectors(flash.position, probe).normalize(), pulse * 0.23)
    if (hit > 0) delta.addScaledVector(warmAim.subVectors(impact.position, probe).normalize(), hit * 0.35)
    warm.position.copy(delta).normalize().applyQuaternion(orientation)
    warm.color.copy(warmTint)
    if (flash) warm.color.lerp(flash.color, pulse / (pulse + warmLevel + 0.01))
    if (hit > 0) warm.color.lerp(impact.color, hit / (hit + warmLevel + 0.01))
    warm.intensity = warmLevel * focus + pulse + hit
    cold.position.copy(coldAxis).normalize().applyQuaternion(orientation)
    cold.color.copy(coldTint)
    cold.intensity = coldLevel
    sky.position.set(0, 1, 0).applyQuaternion(orientation)
    skyTint.lerp(bounce.copy(skyBase).lerp(coldTint, 0.24 + 0.22 * shaft), ease)
    floorTint.lerp(bounce.copy(earth).lerp(warmTint, 0.13 + 0.44 * flame), ease)
    const ambient = (dome?.intensity ?? 0.658) / 0.658
    const skyTarget = (0.64 + 0.16 * aisle + 0.18 * shaft + 0.36 * flame) * ambient + 0.05 * alarm
    skyLevel += (skyTarget - skyLevel) * ease
    const spill = diffuse / (skyLevel + diffuse + 0.001)
    sky.color.copy(skyTint).lerp(warmTint, spill)
    sky.groundColor.copy(floorTint).lerp(warmTint, spill)
    sky.intensity = skyLevel + diffuse + pulse * 0.11
  }
}
