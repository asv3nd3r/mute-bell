import { freshGait, injure, groundSpeed, land, footfall, dashDuration, surge, balance } from './gait.js'
import { rested, senseDanger, headPose } from './senses.js'
// The arena and the rules use metres and seconds. No dependency on frame rate or DOM.
const { cos, sin, max, min, hypot, abs, PI, random } = Math
export const clamp = (n, lo, hi) => max(lo, min(hi, n))
export const pillars = [-1, 1].flatMap((s) =>
  [-8, 0, 8]
    .map((z) => ({ x: s * 5.1, z, r: 0.98, h: 15 }))
    .concat({ x: s * 2.68, z: 7.6, r: 0.51, h: 0.72 }),
)
const spawnSpots = [
  [-2, -9],
  [2, -9],
  [-8, -8],
  [8, -8],
  [8, 2],
  [-8, 2],
  [8, 12],
  [-8, 12],
  [0, 13],
  [0, -9],
]
export const types = {
  monk: { hp: 2, reach: 1.55, damage: 14, rate: 0.94, speed: 1.56, height: 2.15, r: 0.425, points: 100 },
  crawler: { hp: 1, reach: 1.44, damage: 10, rate: 0.68, speed: 3.13, height: 1.12, r: 0.406, points: 125 },
  warden: {
    hp: 5,
    reach: 2.04,
    damage: 25,
    rate: 1.25,
    speed: 1.14,
    height: 2.8,
    r: 0.445,
    wide: 0.62,
    points: 300,
  },
}
export function numeral(v) {
  if (v > 39) return String(v)
  let s = ''
  for (const [w, l] of [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ])
    while (v >= w) {
      s += l
      v -= w
    }
  return s
}
export const refillTime = 0.46
export const introTime = 7.5
export const warningTime = 1.65
// The camera and projectiles share the deflected line of sight. Accumulated
// mouse input stays independent of the impulse and survives the recovery.
export function impactView(p) {
  const u = p.stunTime
  if (!p.react || u >= 1) return { pitch: 0, yaw: 0, roll: 0, drop: 0 }
  const a = 1.6 * p.force * (1 - Math.exp(-37 * u)) * Math.exp(-5.55 * u)
  const back = Math.cos(11.2 * u)
  const kick = a * (back + 0.13 * sin(34 * u))
  const side = p.side
  return {
    yaw: side * (0.211 * kick + 0.036 * a * sin(39 * u)),
    pitch: (p.crushed ? -0.219 : 0.155) * kick + 0.034 * a * sin(28 * u),
    roll: side * 0.159 * a * sin(11.4 * u + 0.46),
    drop: -a * (p.crushed ? 0.3 : 0.17) * sin(11 * u + 0.61),
  }
}

export const immersion = (e) => e.height * (1 - e.spawn) ** 2
export const maskPose = (e) => {
  const low = e.type === 'crawler',
    heavy = e.type === 'warden'
  return {
    y: (low ? 0.734 : heavy ? 2.32 : 1.68) - immersion(e) - (low ? 0.08 : 0.17) * e.rush - 0.07 * e.listen,
    front: low ? 0.738 : heavy ? 0.72 : 0.63,
  }
}
const length = (p, q) => hypot(p.x - q.x, p.z - q.z)
function separate(p, b, r) {
  const d = length(p, b)
  if (d < r) {
    const k = (r - d) / (d || 1)
    p.x += d ? (p.x - b.x) * k : r
    p.z += (p.z - b.z) * k
  }
}
function confine(p, r) {
  p.x = clamp(p.x, -10.36 + r, 10.36 - r)
  p.z = clamp(p.z, -10.96 + r, 14.34 - r)
  for (const b of pillars) if ((p.y || 0) < b.h) separate(p, b, b.r + r)
}
function clear(p, q) {
  const a = q.x - p.x,
    b = q.z - p.z
  for (const c of pillars) {
    const f = clamp(((c.x - p.x) * a + (c.z - p.z) * b) / (a * a + b * b || 1), 0, 1)
    if (hypot(c.x - p.x - f * a, c.z - p.z - f * b) < c.r - 0.06) return false
  }
  return true
}
// Smooth tangent steering around the pillars. Keep the same detour until the way opens.
function steer(e, p, d) {
  let x = (p.x - e.x) / d,
    z = (p.z - e.z) / d,
    near = 1e3,
    block = null,
    side
  for (const b of pillars) {
    const a = b.x - e.x,
      k = b.z - e.z,
      f = a * x + k * z,
      l = x * k - z * a
    if (f > 0 && f < near && f < d && abs(l) < b.r + e.r + 0.02) {
      block = b
      near = f
      side = l
    }
  }
  if (block) {
    if (e.detour !== block) e.side = side >= 0 ? -1 : 1
    const a = block.x - e.x,
      b = block.z - e.z
    const angle = Math.atan2(b, a) + e.side * Math.asin(min(0.999, (block.r + e.r + 0.14) / hypot(a, b)))
    x = cos(angle)
    z = sin(angle)
  }
  e.detour = block
  return [x, z]
}
export class Arena {
  constructor(emit) {
    this.emit = emit
    this.reset()
  }
  cancelFire() {
    this.fireHeld = false
    this.bufferedFire = false
  }
  reset() {
    this.cancelFire()
    Object.assign(this, {
      p: {
        x: 0,
        y: 0,
        z: 10,
        dx: 0,
        dy: 0,
        dz: 0,
        yaw: 0,
        pitch: -0.052,
        hp: 100,
        ammo: 12,
        inv: 0,
        ...freshGait(),
        shoveX: 0,
        shoveZ: 0,
        force: 0,
        side: 0,
        stunTime: 2,
        crushed: false,
        react: true,
        ...rested(),
        dash: 0,
        dashCD: 0,
        next: 0,
      },
      wave: 1,
      score: 0,
      kills: 0,
      combo: 0,
      comboTime: 0,
      phase: 'quiet',
      timer: introTime,
      tension: 0,
      soundGap: 0,
      t: 0,
      collapse: null,
      fallIn: Infinity,
      spawnIn: 0,
      unborn: 0,
      shots: [],
      enemies: [],
      drops: [],
      ended: false,
      rescue: 0,
      comboBest: 0,
    })
    const cantor = this.spawn('monk', -1.8, 4.35, true)
    const lurker = this.spawn('crawler', 6.6, 12.95, true)
    cantor.spawn = lurker.spawn = 0
    cantor.lead = true
    lurker.ambush = true
  }
  spawn(type, x, z, initial = false) {
    const e = {
      ...types[type],
      type,
      x,
      z,
      dir: Math.atan2(this.p.x - x, this.p.z - z),
      phase: random() * 21,
      initial,
      ghost: false,
      listen: 0,
      rush: 0,
      twitch: 0,
      action: 'stalk',
      timeLeft: 0.8 + random() * 2.2,
      flank: random() < 0.5 ? -1 : 1,
      stride: 0,
      spawn: initial ? 1 : 0,
      dead: 0,
      hurt: 0,
      attack: 0,
      cd: 0,
      kx: 0,
      kz: 0,
      motion: 0,
    }
    confine(e, e.r)
    this.enemies.push(e)
    if (!initial) this.emerge(e)
    return e
  }
  get remaining() {
    return this.unborn + this.enemies.filter((e) => !e.dead).length
  }
  // Opening cues live on the simulation clock, including after a pause.
  prelude(dt) {
    const t = this.t
    this.tension = clamp(t / introTime, 0, 1)
    const singer = this.enemies.find((e) => e.lead),
      stalker = this.enemies.find((e) => e.ambush)
    if (!singer || !stalker) return
    const cue = (at) => t >= at && t - dt < at
    if (cue(0.75)) this.emit('chain', stalker)
    if (cue(1.82)) this.emit('water', singer)
    singer.ghost = t >= 2.14 && t < 3.55
    if (cue(2.72) || cue(3.32) || cue(4.76)) this.emit('ripple', singer)
    if (cue(3.55)) this.emerge(singer)
    singer.spawn = clamp((t - 3.55) / 1.87, 0, 1)
    if (cue(4.21) || cue(5.31) || cue(6.68)) singer.twitch = 1
    if (cue(5.7)) this.emit('breath', singer)
    singer.listen = clamp((t - 5.37) * 1.25, 0, 1)
    if (cue(6.1)) this.emerge(stalker)
    stalker.spawn = clamp((t - 6.1) / 1.4, 0, 1)
  }
  emerge(e) {
    if (!e.opened) {
      e.opened = true
      this.emit('spawn', e)
    }
  }
  fight(earlyShot = false) {
    this.fallIn = this.wave === 1 ? 2.72 : 2.9 + random() * 3.7
    this.tension = 1
    for (const e of this.enemies) {
      if (e.ambush || e.lead) {
        // Starting to run still reveals the breach. Shooting straight into the
        // apparition keeps it hittable even if the prelude was interrupted.
        if (!e.opened) e.interrupted = true
        this.emerge(e)
      }
      if (e.lead) {
        if (earlyShot) e.spawn = 1
        e.ghost = false
        e.action = 'listen'
        e.timeLeft = 0.42
        e.twitch = 1
        e.flank = -1
      }
      if (e.ambush) {
        e.spawn = Math.max(e.spawn, 0.15)
        e.action = 'stalk'
        e.timeLeft = 0.76
        e.flank = 1
      }
      e.initial = false
    }
    this.phase = 'fight'
    this.unborn = 3 + (this.wave - 1) * 3
    this.spawnIn = 0.48
    if (this.wave > 1) {
      this.unborn += 2
      for (let i = 0; i < min(2 + Math.floor(this.wave / 2), 5); i++) this.summon()
    }
    this.emit('fight')
  }
  summon() {
    const p = this.p,
      w = this.wave
    let spots = spawnSpots.filter(
      ([x, z]) => hypot(p.x - x, p.z - z) > 7 && !this.enemies.some((e) => hypot(e.x - x, e.z - z) < 1.6),
    )
    if (!spots.length) spots = spawnSpots.filter(([x, z]) => hypot(p.x - x, p.z - z) > 7)
    if (w === 1) {
      const cue = [
        [-1.2, -8.5],
        [-7.5, 0.4],
        [2.1, -3.6],
      ][this.unborn - 1]
      if (cue && hypot(p.x - cue[0], p.z - cue[1]) > 6.3) spots = [cue]
      else if (spots.some((a) => a[1] < 1)) spots = spots.filter((a) => a[1] < 1)
    }
    const [x, z] = spots[Math.floor(random() * spots.length)]
    const type =
      w >= 3 && (this.unborn === 3 * w + 2 || (w >= 4 && this.unborn % 6 === 2))
        ? 'warden'
        : this.unborn % 3 === 1 || (w >= 3 && random() < 0.17)
          ? 'crawler'
          : 'monk'
    this.spawn(type, x + random() - 0.5, z + random() - 0.5)
    this.unborn--
  }
  tick(dt, input) {
    if (this.ended) return
    const p = this.p
    this.t += dt
    p.stunTime = min(2, p.stunTime + dt)
    p.react = input.shaking !== false
    this.timer -= dt
    this.soundGap -= dt
    if (this.phase === 'quiet') this.prelude(dt)
    this.comboTime -= dt
    if (this.comboTime < 0) this.combo = 0
    this.rescue -= dt
    p.inv -= dt
    // The browser preserves short press events between ticks. Input sources
    // supplying only a button level (e.g. replays) use its rising edge.
    const pressed = input.firePressed ?? (!!input.fire && !this.fireHeld)
    this.fireHeld = !!input.fire
    if (pressed && p.ammo && p.next > 0 && p.next <= 0.12) this.bufferedFire = true
    p.next -= dt
    p.dashCD -= dt
    p.dash -= dt
    if (
      this.phase === 'quiet' &&
      (this.timer < 1e-7 || pressed || (this.t > 0.4 && hypot(p.x, p.z - 10) > 1.9))
    )
      this.fight(pressed)
    if (this.phase === 'rest' && this.timer < 0) {
      this.wave++
      this.fight()
    }
    this.move(dt, input)
    if (p.next <= 0 && (pressed || this.bufferedFire)) {
      this.bufferedFire = false
      this.shoot()
    }
    const wasEmpty = p.ammo === 0
    if (p.ammo === 0 && this.rescue <= 0) {
      p.ammo = 2
      this.emit('mercy')
    }
    this.projectiles(dt)
    for (const e of this.enemies) this.think(e, dt)
    if (this.phase === 'fight' && this.remaining > 0) this.roof(dt)
    senseDanger(this, dt, clear)
    this.enemies = this.enemies.filter((e) => e.dead < 2.18)
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const drop = this.drops[i]
      drop.age += dt
      const d = length(p, drop)
      if (p.ammo < 18 && d < 2.05 && clear(drop, p)) {
        drop.x += (p.x - drop.x) * min(1, dt * 9)
        drop.z += (p.z - drop.z) * min(1, dt * 9)
        if (d < 1.03) {
          const gain = min(18 - p.ammo, drop.count)
          p.ammo += gain
          this.emit('pickup', { gain })
          drop.count -= gain
          if (!drop.count) this.drops.splice(i, 1)
          continue
        }
      }
      if (drop.age > 35) this.drops.splice(i, 1)
    }
    if (p.hp <= 0) {
      this.ended = true
      this.emit('over')
      return
    }
    if (this.phase === 'fight') {
      this.spawnIn -= dt
      if (this.unborn > 0 && this.spawnIn <= 0 && this.remaining - this.unborn < min(4 + this.wave, 14)) {
        this.summon()
        this.spawnIn = max(0.42, 1.65 - this.wave * 0.127)
      }
      if (this.remaining === 0) {
        this.phase = 'rest'
        this.collapse = null
        this.tension = 0
        this.timer = 6.8
        p.hp = min(100, p.hp + 22)
        p.ammo = max(7, p.ammo)
        this.score += this.wave * 200
        this.emit('rest')
      }
    }
    if (wasEmpty && p.ammo > 0) {
      p.next = Math.max(p.next, refillTime)
      this.emit('refill')
    }
  }
  roof(dt) {
    const p = this.p
    if (!this.collapse) {
      this.fallIn -= dt
      if (this.fallIn > 0) return
      // Lock the impact point at the first sound. It cannot follow the player.
      const yaw = p.yaw + (random() - 0.5) * 0.54
      const f = (this.collapse = {
        type: 'vault',
        age: 0,
        height: 6,
        radius: 2.24,
        x: p.x - sin(yaw) * 1.52,
        z: p.z - cos(yaw) * 1.52,
        damage: 17,
      })
      confine(f, 0.65)
      if (!clear(p, f) || length(p, f) > 2) {
        f.x = p.x - 0.41 * sin(p.yaw)
        f.z = p.z - 0.41 * cos(p.yaw)
        confine(f, 0.32)
      }
      this.emit('warning', f)
      return
    }
    const f = this.collapse
    f.age += dt
    if (f.age < warningTime) return
    f.height = 0.2
    this.emit('crash', f)
    const d = length(p, f)
    if (d < f.radius && clear(p, f) && p.inv <= 0) {
      f.damage = d < 1.22 ? 21 : 14
      this.stagger(f)
    }
    this.collapse = null
    this.fallIn = max(5.2, 10 - this.wave * 0.42) + random() * 4.8
  }
  stagger(source) {
    const p = this.p
    if (p.inv > 0 || p.hp <= 0) return
    const d = length(p, source)
    const ax = d > 0.01 ? (p.x - source.x) / d : sin(p.yaw)
    const az = d > 0.01 ? (p.z - source.z) / d : cos(p.yaw)
    // Turn away from the hit. Alternate the shoulder for blows straight ahead.
    const side = -ax * cos(p.yaw) + az * sin(p.yaw)
    p.side = (abs(side) < 0.13 ? (p.side >= 0 ? -1 : 1) : Math.sign(side)) * (0.68 + 0.32 * abs(side))
    p.crushed = source.type === 'vault'
    p.force = p.crushed ? 1.2 : source.type === 'warden' ? 1.39 : source.type === 'crawler' ? 0.81 : 1.02
    p.stunTime = 0
    p.shoveX = ax * 10.75 * p.force
    p.shoveZ = az * 10.75 * p.force
    p.hp = max(0, p.hp - source.damage)
    injure(p)
    p.inv = 0.64
    this.combo = 0
    this.emit('hurt', source)
  }
  move(dt, k) {
    const p = this.p,
      s = sin(p.yaw),
      c = cos(p.yaw)
    let x = k.right * c - k.forward * s,
      z = -k.forward * c - k.right * s
    const amount = min(1, hypot(x, z))
    const mag = max(1, hypot(x, z))
    x /= mag
    z /= mag
    if (k.dash && p.dashCD <= 0) {
      p.dash = dashDuration
      p.dashCD = 1.7
      p.inv = 0.28
      p.ax = amount > 0.15 ? x / amount : -s
      p.az = amount > 0.15 ? z / amount : -c
      this.emit('dash')
    }
    p.footAge = min(p.footAge + dt, 1)
    if (k.jump && p.y === 0) {
      p.dy = 5.25
      this.emit('step', p)
    }
    p.dy -= 15.8 * dt
    p.y += dt * p.dy
    if (p.y < 0) {
      if (p.dy < -3) {
        land(p)
        this.emit('step', p)
      }
      p.dy = 0
      p.y = 0
    }
    const speed = groundSpeed(p, dt, k.sprint && amount > 0.14)
    const drag = 1 - Math.exp(-dt * (p.y > 0 ? 6 : amount > 0 ? 12.8 : 16.8))
    p.dx += (x * speed - p.dx) * drag
    p.dz += (z * speed - p.dz) * drag
    const ox = p.x,
      oz = p.z
    const burst = surge(p.dash, dt)
    const vx = burst ? p.dx + burst * (20.8 * p.ax - p.dx) : p.dx
    const vz = burst ? p.dz + burst * (20.8 * p.az - p.dz) : p.dz
    p.x += (vx + p.shoveX) * dt
    p.z += (vz + p.shoveZ) * dt
    p.shoveX *= Math.exp(-7.6 * dt)
    p.shoveZ *= Math.exp(-7.6 * dt)
    for (const e of this.enemies) if (!e.dead && e.spawn > 0.6) separate(p, e, e.r + 0.39)
    confine(p, 0.32)
    // The footstep cadence follows ground actually covered. A wall, free fall
    // or a knockback should not produce spurious running steps.
    balance(p, dt, (p.x - ox) / dt, (p.z - oz) / dt)
    const desired = hypot(p.dx, p.dz)
    const covered = ((p.x - ox) * p.dx + (p.z - oz) * p.dz) / (max(0.00001, desired) * dt)
    const foot = footfall(p, dt, clamp(covered, 0, desired))
    if (foot) this.emit(foot, p)
  }
  shoot() {
    const p = this.p
    if (!p.ammo) {
      p.next = 0.28
      this.emit('empty')
      return
    }
    const deflect = headPose(p, impactView(p)),
      yaw = p.yaw + deflect.yaw,
      pitch = clamp(p.pitch + deflect.pitch, -1.54, 1.54)
    const x = -sin(yaw) * cos(pitch),
      z = -cos(yaw) * cos(pitch),
      y = sin(pitch)
    const shot = {
      x: p.x + cos(p.yaw) * deflect.lean,
      y: p.y + 1.67 + deflect.drop,
      z: p.z - sin(p.yaw) * deflect.lean,
      vx: x,
      vy: y,
      vz: z,
      dist: 0,
      ox: cos(p.yaw),
      oz: -sin(p.yaw),
    }
    this.shots.push(shot)
    this.emit('shoot')
    p.ammo--
    p.next = 0.465
    if (!p.ammo) this.rescue = 3.25
    else this.emit('refill')
  }
  stash(x, z, count) {
    const d = { x, z, count, age: 0 }
    confine(d, 0.14)
    this.drops.push(d)
    if (this.drops.length > 42) this.drops.shift()
  }
  projectiles(dt) {
    for (let i = this.shots.length - 1; i >= 0; i--) {
      const a = this.shots[i]
      // Substeps keep the fast projectiles from crossing a hit volume between ticks.
      const n = Math.ceil((dt * 68) / 0.17),
        r = (dt * 68) / n
      for (let j = 0; j < n; j++) {
        a.x += a.vx * r
        a.y += a.vy * r
        a.z += a.vz * r
        a.dist += r
        if (
          abs(a.x) > 10.57 ||
          a.y < 0.02 ||
          a.y > 12 ||
          a.z < -11.8 ||
          a.z > 14.48 ||
          pillars.some((b) => a.y < b.h && length(a, b) < b.r)
        ) {
          this.emit('miss', a)
          this.stash(a.x, a.z, 1)
          this.shots.splice(i, 1)
          break
        }
        let target = null,
          crit = false
        for (const e of this.enemies) {
          if (e.dead || e.spawn < 0.45) continue
          const { y: h, front: f } = maskPose(e)
          const d = hypot(a.x - e.x - sin(e.dir) * f, a.z - e.z - cos(e.dir) * f)
          const weak = d < (e.wide || e.r) + 0.022 && abs(a.y - h) < (e.type === 'warden' ? 0.4 : 0.32)
          if (
            weak ||
            (length(e, a) < (e.wide || e.r) + 0.105 && a.y > 0 && a.y < e.height - immersion(e) + 0.07)
          ) {
            target = e
            crit = weak
            break
          }
        }
        if (target) {
          this.impact(target, a, crit)
          this.shots.splice(i, 1)
          break
        }
      }
    }
  }
  impact(e, a, crit) {
    e.hp -= crit ? 2 : 1
    e.hurt = 1
    e.twitch = 1
    const force = (e.type === 'warden' ? 2 : 6) * (e.hp <= 0 ? (crit ? 2.26 : 1.72) : 1)
    e.kx = a.vx * force
    e.kz = a.vz * force
    if (e.hp <= 0) {
      e.dead = 0.001
      this.kills++
      this.combo++
      this.comboBest = max(this.comboBest, this.combo)
      this.comboTime = 3.35
      this.score += (e.points + (crit ? 50 : 0)) * min(5, this.combo)
    } else {
      this.score += 25
      if (e.type !== 'warden') {
        e.attack = 0
        e.cd = 0.24
      }
    }
    this.emit('impact', { target: e, at: a, crit })
  }
  think(e, dt) {
    const p = this.p
    e.twitch = max(0, e.twitch - dt / 0.26)
    e.hurt = max(0, e.hurt - 4 * dt)
    e.x += e.kx * dt
    e.z += e.kz * dt
    e.kx *= Math.exp(-7 * dt)
    e.kz *= Math.exp(-7 * dt)
    confine(e, e.r)
    if (e.dead) {
      const prev = e.dead
      e.dead += dt
      if (prev < 0.53 && e.dead >= 0.53) this.emit('mask', e)
      if (e.dead > 1.43 && !e.spent) {
        this.stash(e.x, e.z, e.type === 'warden' ? 5 : e.type === 'monk' ? 3 : 2)
        this.emit('shed', e)
        e.spent = true
      }
      return
    }
    if (this.phase !== 'fight') return
    if (e.spawn < 1) {
      const last = e.spawn
      e.spawn = min(1, e.spawn + dt * (e.type === 'warden' ? 0.94 : e.type === 'crawler' ? 1.6 : 1.24))
      if (last < 0.48 && e.spawn >= 0.48) this.emit('ripple', e)
      if (e.spawn === 1) e.twitch = 1
      return
    }
    let d = max(0.001, length(e, p))
    const look = Math.atan2(p.x - e.x, p.z - e.z)
    if (e.attack < 0.32) e.dir += Math.atan2(sin(look - e.dir), cos(look - e.dir)) * min(1, dt * 12)
    e.cd -= dt
    const crawler = e.type === 'crawler',
      heavy = e.type === 'warden'
    // A pause with a sound is the warning. A stalker cannot stop mid-strike.
    if (!e.attack && e.hurt < 0.3) e.timeLeft -= dt
    if (e.attack || d < e.reach) {
      if (e.action !== 'stalk') {
        e.action = 'stalk'
        e.timeLeft = 0.66 + random()
      }
    } else if (e.timeLeft <= 0) {
      if (e.action === 'stalk') {
        e.action = 'listen'
        e.twitch = 1
        e.timeLeft = crawler ? 0.35 : heavy ? 0.94 : 0.57 + random() * 0.29
        if (d < 12 && this.soundGap <= 0) {
          this.emit(heavy ? 'chain' : 'breath', e)
          this.soundGap = 0.42
        }
      } else if (e.action === 'listen') {
        e.action = 'rush'
        e.timeLeft = crawler ? 0.73 : heavy ? 1.6 : 1.08
        e.twitch = 1
        this.emit('ripple', e)
        if (d < 14 && this.soundGap <= 0.14) {
          this.emit('rush', e)
          this.soundGap = 0.32
        }
      } else {
        e.action = 'stalk'
        e.timeLeft = 1.1 + random() * 2
        e.flank = -e.flank
      }
    }
    e.listen += ((e.action === 'listen' ? 1 : 0) - e.listen) * min(1, dt * 11)
    e.rush += ((e.action === 'rush' ? 1 : 0) - e.rush) * min(1, dt * (e.action === 'rush' ? 14 : 6))
    let motion = 0
    if (e.attack) {
      const prev = e.attack
      e.attack += dt / e.rate
      if (
        prev < 0.65 &&
        e.attack >= 0.65 &&
        d < e.reach + 0.38 &&
        p.inv <= 0 &&
        !(e.type === 'crawler' && p.y > 0.5) &&
        clear(e, p) &&
        cos(look - e.dir) > 0.28
      ) {
        this.stagger(e)
      }
      if (e.attack >= 1) {
        e.attack = 0
        e.cd = 0.52
      }
    } else if (d < e.reach && e.cd <= 0 && clear(e, p)) {
      e.attack = 0.001
      this.emit('attack', e)
    } else if (d > e.reach * 0.75) {
      const [u, v] = steer(e, p, d)
      // The outside flank closes as the enemy enters striking distance.
      // Tangent steering takes priority beside columns, so orbiting cannot trap a pack.
      const arc =
        e.detour || heavy
          ? 0
          : e.flank * (crawler ? 0.52 : 0.36) * clamp((d - 2.7) * 0.28, 0, 1) * (1 - e.rush)
      const pace = (1 - e.listen) ** 2 * (1 + e.rush * (crawler ? 1.22 : heavy ? 0.83 : 1.56))
      const travel =
        dt * e.speed * min(1.48, 1 + (this.wave - 1) * 0.044) * (e.hurt > 0.32 ? 0.14 : 1) * pace
      e.x += (u * cos(arc) - v * sin(arc)) * travel
      e.z += (v * cos(arc) + u * sin(arc)) * travel
      motion = min(1, pace)
      e.stride += travel
      if (e.stride > (crawler ? 0.77 : heavy ? 1.27 : 1.04)) {
        e.stride = 0
        this.emit('ripple', e)
        if (d < 7 && this.soundGap <= 0) {
          this.emit('water', e)
          this.soundGap = 0.26
        }
      }
    }
    e.motion += (motion - e.motion) * min(1, dt * 11)
    for (const o of this.enemies) if (o !== e && !o.dead && o.spawn > 0.7) separate(e, o, e.r + o.r + 0.12)
    separate(e, p, e.r + 0.38)
    confine(e, e.r)
  }
}
