// Only deliberate changes of gaze count here. Gait, recoil and brief startles
// have their own optical treatment and must not smear a stationary view.
const { min, max, hypot, exp, atan2, sin, cos } = Math
export function updateTurn(v, dx, dy, dt, enabled) {
  if (!enabled) {
    v.vx = v.vy = v.turnX = v.turnY = 0
    return
  }
  if (dt <= 0) return
  const dxRad = atan2(sin(dx), cos(dx))
  const scale = min(1 / max(0.002, dt), 8 / (hypot(dxRad, dy) || 1))
  const u = dxRad * scale,
    w = dy * scale
  const reversing = u * v.vx + w * v.vy < 0
  const k = 1 - exp(-dt * (reversing ? 85 : u || w ? 44 : 38))
  v.vx += (u - v.vx) * k
  v.vy += (w - v.vy) * k
  const speed = hypot(v.vx, v.vy)
  const fraction = max(0, min(1, (speed - 0.105) / (Math.PI - 0.105)))
  const magnitude = (1 - (1 - fraction) ** 1.55) * min(1, fraction * 9)
  v.turnX = (v.vx * magnitude) / (speed || 1)
  v.turnY = (v.vy * magnitude) / (speed || 1)
}
