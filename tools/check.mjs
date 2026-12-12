import assert from 'node:assert/strict'

let rnd = 1
Math.random = () => (rnd = (Math.imul(1664525, rnd) + 1013904223) >>> 0) / 4294967296
const { Arena, types, pillars, maskPose, introTime, warningTime, impactView } = await import(
  '../src/world.js'
)
const dt = 1 / 90,
  off = { forward: 0, right: 0, fire: false, jump: false, dash: false, sprint: false }
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const abs = Math.abs
const valid = (a, r = 0.32) =>
  a.x >= -10.36 + r - 1e-4 &&
  a.x <= 10.36 - r + 1e-4 &&
  a.z >= -10.96 + r - 1e-4 &&
  a.z <= 14.34 - r + 1e-4 &&
  pillars.every((b) => (a.y || 0) >= b.h || dist(a, b) > b.r + r - 1e-4)
const arena = () => {
  const events = {}
  const a = new Arena((n, d) => {
    events[n] ??= []
    events[n].push({ t: a.t, d })
  })
  a.ev = events
  return a
}
const empty = () => {
  const a = arena()
  a.enemies.length = 0
  a.timer = Infinity
  return a
}
const go = (a, n = 1, k = off) => {
  for (let i = 0; i < n; i++) a.tick(dt, k)
}
function checkBasics() {
  let a = arena()
  assert(a.enemies.every((e) => !e.spawn))
  go(a, 90)
  assert(a.ev.chain[0].d.ambush)
  go(a, 135)
  assert(a.ev.water[0].d.lead)
  assert(a.enemies[0].ghost && !a.enemies[0].spawn)
  go(a, 160)
  assert(!a.enemies[0].ghost && a.enemies[0].spawn > 0 && a.enemies[0].spawn < 1)
  go(a, Math.round(introTime * 90) - 1 - 385)
  assert.equal(a.enemies[0].spawn, 1)
  assert(a.enemies[0].listen > 0.95 && a.enemies[1].spawn > 0.98)
  assert(a.ev.breath[0].t > a.ev.spawn[0].t)
  assert.equal(a.phase, 'quiet')
  go(a, 1)
  assert.equal(a.phase, 'fight')
  assert.equal(a.remaining, 5)
  go(a, 55)
  assert(a.enemies[0].rush > 0.8)
  assert(a.ev.rush[0].d.lead)
  go(a, 90 * 90)
  assert(a.ended)
  assert.equal(a.ev.over.length, 1)
  const idle = a.t
  a.reset()
  assert(!a.ended)
  assert.equal(a.enemies.length, 2)
  assert.equal(a.kills, 0)
  assert.equal(a.score, 0)
  assert.equal(a.p.hp, 100)
  assert.equal(a.p.ammo, 12)
  go(a, 1, { ...off, fire: true })
  assert.equal(a.phase, 'fight')
  assert.equal(a.p.ammo, 11)
  a = empty()
  a.p.ammo = 1
  a.p.pitch = 0
  go(a, 1, { ...off, fire: true })
  assert.equal(a.p.ammo, 0)
  go(a, 40)
  assert.equal(a.drops.length, 1)
  assert.equal(a.drops[0].count, 1)
  go(a, 260)
  assert.equal(a.p.ammo, 2)
  assert.equal(a.ev.mercy.length, 1)
  // Cross the arena at the new walking speed, allowing for a temporary limp.
  go(a, 810, { ...off, forward: 1 })
  assert.equal(a.p.ammo, 3)
  assert.equal(a.ev.pickup.length, 1)
  a = empty()
  a.p.ammo = 17
  a.stash(a.p.x, a.p.z, 5)
  go(a, 1)
  assert.equal(a.p.ammo, 18)
  const overflow = a.drops.length
  assert.equal(overflow, 1)
  assert.equal(a.drops[0].count, 4)
  a.p.ammo = 13
  go(a, 1)
  assert.equal(a.p.ammo, 17)
  assert.equal(a.drops.length, 0)
  assert.equal(a.ev.pickup[1].d.gain, 4)
  a = empty()
  a.phase = 'fight'
  a.spawnIn = Infinity
  a.unborn = 1
  const target = a.spawn('monk', 0, 5, true)
  a.p.pitch = Math.atan2(target.height - 0.33 - 1.67, 5)
  go(a, 1, { ...off, fire: true })
  go(a, 14)
  if (!target.dead) {
    go(a, 28)
    go(a, 1, { ...off, fire: true })
    go(a, 19)
  }
  assert.equal(a.kills, 1)
  assert.equal(a.drops.length, 0)
  go(a, 132)
  assert.equal(a.drops.length, 1)
  assert.equal(a.drops[0].count, 3)
  assert.equal(a.ev.shed.length, 1)
  assert.equal(a.ev.mask.length, 1)
  assert(a.ev.mask[0].t < a.ev.shed[0].t)
  go(a, 140, { ...off, forward: 1 })
  assert.equal(a.ev.pickup.length, 1)
  a = empty()
  a.p.x = -5.1
  a.p.z = 12
  go(a, 50, { ...off, forward: 1, dash: true })
  assert(a.p.z >= 9.3 - 1e-5)
  assert(a.p.dashCD > 0)
  a = empty()
  a.p.x = -5.1
  a.p.z = 12
  a.p.pitch = 0
  a.spawn('monk', -5.1, 3, true)
  go(a, 1, { ...off, fire: true })
  go(a, 9)
  assert.equal(a.ev.miss.length, 1)
  assert.equal(a.ev.impact, undefined)
  a = empty()
  a.timer = 1e9
  let worst = 0,
    bad = 0
  for (let i = 0; i < 30000; i++) {
    a.p.yaw += Math.random() * 0.4 - 0.2
    go(a, 1, { ...off, forward: 1, dash: i % 155 === 0, jump: i % 82 === 0 })
    if (!valid(a.p)) bad++
    worst = Math.max(worst, a.p.y)
  }
  assert.equal(bad, 0)
  console.log({ idleDeath: idle, jumpPeak: worst, invalidPlayer: bad, overflowDropsLeft: overflow })
}
function checkIntroSkip() {
  // Even a shot fired during the apparition should encounter a real target.
  for (const frame of [0, 212, 332, 517, 650]) {
    const game = arena(),
      e = game.enemies[0]
    go(game, frame)
    game.p.yaw = Math.atan2(game.p.x - e.x, game.p.z - e.z)
    game.p.pitch = 0
    go(game, 1, { ...off, fire: true })
    assert.equal(game.phase, 'fight')
    assert(!e.ghost && e.spawn === 1)
    go(game, 15)
    assert.equal(game.ev.fight.length, 1)
    assert.equal(game.ev.impact.length, 1)
    assert(game.ev.impact[0].d.crit)
    go(game, 110)
    assert.equal(game.ev.mask.length, 1)
    assert.equal(game.ev.chain?.length || 0, frame >= 68 ? 1 : 0)
  }
  const game = arena()
  go(game, 64, { ...off, forward: 1 })
  assert.equal(game.phase, 'fight')
  assert.equal(game.p.ammo, 12)
  assert.equal(game.ev.fight.length, 1)
  assert(!game.ev.chain)
  assert(game.enemies[0].spawn > 0 && game.enemies[0].spawn < 1)
  assert.equal(game.ev.spawn.filter((v) => v.d.lead).length, 1)
  go(game, 70)
  assert.equal(game.enemies[0].spawn, 1)
  assert.equal(game.ev.spawn.filter((v) => v.d.lead).length, 1)
  console.log('Opening cues, early shots and movement skip OK')
}

function checkHeads() {
  const r = {}
  for (let type of Object.keys(types)) {
    const q = (r[type] = { crit: 0, body: 0, miss: 0 })
    for (let i = 0; i < 1000; i++) {
      const a = empty()
      a.p.z = 12
      const d = 1.9 + Math.random() * 19
      const e = a.spawn(type, 0, 12 - d, true)
      const mask = maskPose(e)
      a.p.pitch = Math.atan2(mask.y - 1.67, d - mask.front)
      a.shoot()
      a.projectiles(dt)
      for (let j = 0; j < 35 && a.shots.length; j++) a.projectiles(dt)
      const hit = a.ev.impact?.[0]?.d
      if (!hit) q.miss++
      else if (hit.crit) q.crit++
      else q.body++
    }
  }
  for (const q of Object.values(r)) assert.equal(q.crit, 1000)
  console.log('Perfect front headshots (static)', r)
}
function checkNavigation() {
  const spots = [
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
  const summary = {},
    failures = []
  for (const type of Object.keys(types)) {
    const q = (summary[type] = { pass: 0, fail: 0, stuck: 0 })
    for (let i = 0; i < 650; i++) {
      const a = empty()
      a.phase = 'fight'
      a.wave = 6
      a.p.x = Math.random() * 19.6 - 9.8
      a.p.z = Math.random() * 24 - 10.3
      a.move(dt, off)
      const [x, z] = spots[i % 10]
      const e = a.spawn(type, x, z, true)
      let t = 0,
        pt = null
      while (t < 28 && !a.ev.attack) {
        t += dt
        a.t = t
        a.think(e, dt)
        if (!pt && t > 24) pt = { x: e.x, z: e.z }
      }
      if (a.ev.attack) q.pass++
      else {
        q.fail++
        if (dist(e, pt) < 0.2) q.stuck++
        failures.push({
          type,
          player: [a.p.x, a.p.z],
          from: [x, z],
          to: [e.x, e.z],
          detour: e.detour,
          side: e.side,
          d: dist(e, a.p),
        })
      }
    }
  }
  console.log('Navigation 28s', summary, failures.slice(0, 3))
  assert.equal(failures.length, 0)
}
checkBasics()
checkIntroSkip()
checkHeads()
checkNavigation()

const game = arena()
for (let w = 1; w <= 10; w++) {
  if (w === 1) game.fight()
  const total = 3 * w + 2
  assert.equal(game.remaining, total)
  while (game.unborn) game.summon()
  if (w >= 3) assert.ok(game.enemies.some((e) => e.type === 'warden'))
  for (const e of game.enemies) {
    e.hp = 1
    game.impact(e, { x: e.x, y: 1, z: e.z, vx: 0, vz: 1 }, false)
  }
  go(game, 1)
  assert.equal(game.phase, 'rest')
  go(game, 614)
  assert.equal(game.phase, 'fight')
  assert.equal(game.wave, w + 1)
}
console.log('10 wave transitions OK')

// A high-refresh screen must not hold a pose until the next 90 Hz simulation tick.
const { DisplayMotion, period } = await import('../src/motion.js')
for (const hz of [30, 60, 75, 90, 120, 144, 165]) {
  const a = arena(),
    view = new DisplayMotion()
  view.remember(a)
  let remainder = 0,
    previous = null
  const identity = new WeakMap()
  for (let i = 0; i < 12 * hz; i++) {
    remainder += 1 / hz
    while (remainder >= period) {
      if (remainder < period * 2) view.remember(a)
      a.tick(period, off)
      remainder -= period
    }
    const screen = view.sample(a, remainder)
    if (previous != null && a.t > 0.05) assert(Math.abs(screen.t - previous - 1 / hz) < 1e-8)
    previous = screen.t
    for (const [k, e] of a.enemies.entries()) {
      assert.notEqual(screen.enemies[k], e)
      if (!identity.has(e)) identity.set(e, screen.enemies[k])
      assert.equal(identity.get(e), screen.enemies[k])
      for (const value of Object.values(screen.enemies[k]))
        if (typeof value === 'number') assert(Number.isFinite(value))
    }
  }
}
console.log('Continuous render time and stable actor bindings across 30–165 Hz')

// Keep a wave active without unrelated enemies or a transition into rest.
function emptyFight() {
  const a = empty()
  a.fight()
  a.spawnIn = Infinity
  return a
}
const walk = { ...off, forward: 1 }
const sprint = { ...walk, sprint: true }
const noDeflection = { yaw: 0, pitch: 0, roll: 0, drop: 0 }

function checkSprint() {
  const a = emptyFight(),
    p = a.p
  p.z = 13.9
  go(a, 12, { ...off, sprint: true })
  assert.equal(p.run, 0)
  assert.equal(p.z, 13.9)
  go(a, 42, walk)
  const walking = -p.dz
  assert(walking > 3.6 && walking <= 3.65)
  // Hold Shift past a full dash cooldown. Check actual travel every tick.
  for (let i = 0; i < 162; i++) {
    const before = p.z,
      speed = -p.dz,
      run = p.run
    go(a, 1, sprint)
    const next = (before - p.z) / dt
    assert(next >= speed - 1e-8 && next < speed + 0.3)
    assert(p.run >= run && p.run - run < 0.1)
    assert(p.inv <= 0 && p.dash <= 0 && p.dashCD <= 0)
  }
  assert(p.run > 0.99 && -p.dz > walking * 1.5 && -p.dz > 5.96 && -p.dz <= 6.001)
  assert.equal(a.ev.dash, undefined)
  for (let i = 0; i < 52; i++) {
    const speed = -p.dz,
      run = p.run
    go(a, 1, walk)
    assert(-p.dz <= speed + 1e-5 && -p.dz > speed - 0.3)
    assert(p.run <= run && run - p.run < 0.1)
  }
  assert(p.run < 0.01 && abs(-p.dz - walking) < 0.15)
  console.log('Held sprint accelerates and releases smoothly without dash or immunity')
}

function checkCollapse() {
  for (const action of ['evade', 'edge', 'centre', 'rest']) {
    const a = emptyFight(),
      p = a.p
    for (let i = 0; i < 5 / dt && !a.collapse; i++) go(a)
    const f = a.collapse
    assert(f && f.type === 'vault' && f.age === 0 && f.z < p.z && dist(p, f) < f.radius)
    assert.equal(a.ev.warning.length, 1)
    assert.equal(a.ev.warning[0].d, f)
    const { x, z } = f
    if (action === 'rest') {
      a.unborn = 0
      go(a, Math.ceil(warningTime / dt) + 1)
      assert.equal(a.phase, 'rest')
      assert.equal(a.collapse, null)
      assert.equal(a.ev.crash, undefined)
      continue
    }
    if (action === 'centre') Object.assign(p, { x, z })
    if (action === 'evade') p.yaw += 0.3
    const steps = Math.ceil(warningTime / dt)
    for (let i = 0; i < steps - 1; i++) {
      go(a, 1, action === 'evade' && i < 45 ? { ...off, right: 1, sprint: true } : off)
      assert.equal(a.collapse.x, x)
      assert.equal(a.collapse.z, z)
      assert.equal(a.ev.crash, undefined)
      assert.equal(p.hp, 100)
    }
    assert.equal(dist(p, f) > f.radius, action === 'evade')
    assert(p.inv <= 0)
    go(a)
    assert.equal(a.ev.warning.length, 1)
    assert.equal(a.ev.crash.length, 1)
    const crash = a.ev.crash[0]
    assert.equal(crash.d.x, x)
    assert.equal(crash.d.z, z)
    const delay = crash.t - a.ev.warning[0].t
    assert(delay >= warningTime - 1e-8 && delay < warningTime + dt)
    assert.equal(a.collapse, null)
    assert(Number.isFinite(a.fallIn) && a.fallIn > warningTime)
    if (action === 'evade') {
      assert.equal(p.hp, 100)
      assert.equal(a.ev.hurt, undefined)
      assert.deepEqual(impactView(p), noDeflection)
    } else {
      assert.equal(p.hp, action === 'centre' ? 79 : 86)
      assert.equal(a.ev.hurt[0].d, f)
      const origin = { x: p.x, z: p.z }
      go(a, 5)
      assert(dist(p, origin) > 0.35 && dist(p, f) > dist(origin, f))
      assert(impactView(p).pitch < -0.1 && impactView(p).drop < -0.1)
      go(a, 90)
      assert.equal(a.ev.hurt.length, 1)
      assert.deepEqual(impactView(p), noDeflection)
    }
  }
  console.log('Collapse warns, locks, misses a sidestep, damages by distance and cancels at rest')
}

function checkStagger() {
  for (const side of [-1, 1])
    for (const shaking of [true, false]) {
      const a = emptyFight(),
        p = a.p,
        keys = { ...off, shaking }
      go(a, 50, { ...sprint, shaking })
      assert(p.run > 0.95 && p.inv <= 0)
      const enemy = a.spawn('monk', side * 1.25, p.z, true)
      enemy.attack = 0.645 // The next tick crosses the strike point during the run.
      go(a, 1, { ...sprint, shaking })
      assert.equal(p.hp, 100 - types.monk.damage)
      assert.equal(a.ev.hurt[0].d, enemy)
      assert(p.shoveX * side < 0)
      assert(Object.values(impactView(p)).every((value) => value === 0))
      go(a, 5, keys)
      assert(p.x * side < -0.35 && valid(p))
      const view = impactView(p)
      if (shaking) {
        assert(view.yaw * side > 0.1 && view.roll * side > 0.08)
        assert(view.pitch > 0.1 && view.drop < -0.08)
      } else assert.deepEqual(view, noDeflection)
      // New mouse input must survive recovery. During the turn, aim follows the sight.
      p.yaw = 0.37
      p.pitch = -0.22
      a.shoot()
      const { vx, vy, vz } = a.shots[0]
      assert(abs(Math.atan2(-vx, -vz) - p.yaw - view.yaw) < 1e-8)
      assert(abs(Math.asin(vy) - p.pitch - view.pitch) < 1e-8)
      go(a, 90, keys)
      assert.deepEqual(impactView(p), noDeflection)
      assert.equal(p.yaw, 0.37)
      assert.equal(p.pitch, -0.22)
      assert(abs(p.shoveX) < 0.01 && valid(p))
    }
  console.log('Melee during sprint, bilateral knockback, aim and camera recovery with shake on and off')
}
checkSprint()
checkCollapse()
checkStagger()

const { headPose } = await import('../src/senses.js')
function checkSenses() {
  for (const shaking of [true, false]) {
    const a = arena(),
      p = a.p,
      k = { ...off, shaking }
    go(a, 366, k)
    assert.equal(a.ev.flinch, undefined)
    go(a, 6, k)
    const impulse = headPose(p, impactView(p))
    assert.equal(a.ev.flinch.length, 1)
    assert(abs(a.ev.flinch[0].t - 4.08) < 0.015)
    assert.equal(p.hp, 100)
    assert.equal(p.yaw, 0)
    assert.equal(p.pitch, -0.052)
    assert(shaking ? abs(impulse.roll) > 0.03 : impulse.roll === 0)
    if (shaking) {
      a.shoot()
      const shot = a.shots.pop()
      assert(abs(Math.atan2(-shot.vx, -shot.vz) - impulse.yaw) < 1e-8)
      assert(abs(Math.asin(shot.vy) - p.pitch - impulse.pitch) < 1e-8)
      assert(abs(shot.y - 1.67 - impulse.drop) < 1e-8)
    }
    go(a, 7, k)
    assert(headPose(p, impactView(p)).blur > 0.9 && p.fear > 0.65)
    go(a, 62, k)
    assert(headPose(p, impactView(p)).blur < 0.055)
    go(a, 192, k)
    assert.equal(a.ev.flinch.length, 1)
    assert(p.fear < 0.23)
    a.reset()
    assert.equal(a.p.fear, 0)
    assert.equal(a.p.fright, 0)
  }
  const a = emptyFight()
  const rms = (k) => {
    const g = emptyFight(),
      p = g.p
    go(g, 46, k)
    let sum = 0,
      soft = 0
    for (let i = 0; i < 95; i++) {
      go(g, 1, k)
      const h = headPose(p, impactView(p))
      assert(Object.values(h).every(Number.isFinite))
      sum += h.roll ** 2 + h.pitch ** 2 + h.yaw ** 2
      soft += h.blur
    }
    return [Math.sqrt(sum / 95), soft / 95]
  }
  const jog = rms(walk),
    run = rms(sprint)
  assert(jog[0] > 0.006 && run[0] > jog[0] * 1.65)
  assert(run[1] > jog[1] * 1.6 && run[1] < 0.38)
  const steady = rms({ ...sprint, shaking: false })
  assert(steady[0] === 0 && steady[1] > 0.1)
  a.fallIn = Infinity
  go(a, 330, sprint)
  a.p.shoveX = 4
  const before = a.ev.step.length
  go(a, 90, sprint)
  assert(a.p.groundedSpeed < 0.001 && before === a.ev.step.length)
  for (const hz of [30, 60, 90, 120, 165]) {
    const g = arena(),
      motion = new DisplayMotion()
    let elapsed = 0,
      peak = 0
    motion.remember(g)
    for (let i = 0; i < hz * 6; i++) {
      elapsed += 1 / hz
      while (elapsed >= period) {
        if (elapsed < 2 * period) motion.remember(g)
        g.tick(period, off)
        elapsed -= period
      }
      const v = motion.sample(g, elapsed)
      const h = headPose(v.p, impactView(v.p))
      assert(Object.values(h).every(Number.isFinite))
      peak = Math.max(peak, h.blur)
    }
    assert(peak > 0.9 && g.ev.flinch.length === 1)
  }
  const crowd = arena()
  while (!crowd.ended && crowd.t < 30) go(crowd)
  const cues = crowd.ev.flinch
  assert(cues.length >= 2)
  for (let i = 1; i < cues.length; i++) assert(cues[i].t - cues[i - 1].t >= 4.65)
  console.log('Startle cue, focus, recovery, cadence against walls and shake controls OK', { jog, run })
}
checkSenses()

const { updateTurn } = await import('../src/turn.js')
function checkInjury() {
  for (const side of [-1, 1]) {
    for (const shaking of [false, true]) {
      const a = emptyFight(),
        p = a.p
      a.fallIn = Infinity
      p.z = 13.85
      const hurt = { x: side * 1.2, z: p.z, type: 'monk', damage: 14 }
      a.stagger(hurt)
      const duration = p.injury
      assert(duration >= 6 && duration <= 8.5 && p.badLeg === side)
      a.stagger({ ...hurt, x: -side * 1.2 })
      assert.equal(p.hp, 86)
      let sag = 0,
        roll = 0,
        slow = 10,
        fast = 0
      const hits = []
      const emit = a.emit
      a.emit = (name, data) => {
        if (name === 'step' || name === 'scuff') hits.push({ name, t: a.t, foot: data.foot })
        emit(name, data)
      }
      for (let i = 0; i < 390; i++) {
        go(a, 1, { ...walk, shaking })
        const pose = headPose(p, impactView(p))
        assert(Object.values(pose).every(Number.isFinite))
        if (i > 90) {
          assert.equal(p.limp, 1)
          slow = Math.min(slow, -p.dz)
          fast = Math.max(fast, -p.dz)
          sag = Math.max(sag, -pose.drop)
          roll = Math.max(roll, -side * pose.roll)
        }
      }
      // The impaired stride must be physical even with all camera shake off.
      assert(slow < 1.94 && fast > 3 && fast < 3.65)
      assert(hits.length >= 7)
      for (let j = 2; j < hits.length; j++) {
        const ev = hits[j],
          dragged = ev.foot === side
        assert.equal(ev.name, dragged ? 'scuff' : 'step')
        assert.notEqual(ev.foot, hits[j - 1].foot)
        const interval = ev.t - hits[j - 1].t
        assert(dragged ? interval > 0.6 && interval < 0.8 : interval > 0.39 && interval < 0.54)
      }
      if (shaking) assert(sag > 0.12 && roll > 0.038)
      else assert(sag === 0 && roll === 0)
      let last = p.limp
      for (let i = 0; i < 270; i++) {
        go(a, 1, { ...walk, shaking })
        assert(last >= p.limp && last - p.limp < 0.01)
        last = p.limp
      }
      assert.equal(p.limp, 0)
      assert(abs(p.dz + 3.65) < 0.03)
      const scuffs = a.ev.scuff.length
      go(a, 75, walk)
      assert.equal(a.ev.scuff.length, scuffs)
      a.reset()
      assert(a.p.injury === 0 && a.p.limp === 0 && a.p.badLeg === 0)
    }
  }
  const a = emptyFight()
  a.fallIn = Infinity
  const p = a.p
  a.stagger({ x: 1, z: p.z, type: 'crawler', damage: 10 })
  const duration = p.injury
  go(a, 93)
  assert(!a.ev.step && !a.ev.scuff)
  a.stagger({ x: -2, z: p.z, type: 'warden', damage: 25 })
  assert(p.injury > duration && p.injury <= 8.5 && p.badLeg === 1)
  go(a, 18)
  go(a, 35, { ...sprint, jump: true })
  assert(p.y > 0 && !a.ev.scuff)
  go(a, 135, sprint)
  assert(p.limp === 1 && p.run > 0.98 && -p.dz < 5.2)
  assert(a.ev.scuff.length >= 1)
  console.log('Both injuries, unequal strides, recovery, repeated hits, jump, Shift and shake-off OK')
}

function checkTurns() {
  for (const hz of [30, 60, 90, 120, 165]) {
    const v = { vx: 0, vy: 0 }
    for (let i = 0; i < hz / 3; i++) updateTurn(v, Math.PI / hz, 0, 1 / hz, true)
    assert(v.turnX > 0.99 && v.turnX <= 1 && v.turnY === 0)
    for (let i = 0; i < hz * 0.18; i++) updateTurn(v, 0, 0, 1 / hz, true)
    assert.equal(v.turnX, 0)
    for (let i = 0; i < hz / 3; i++) updateTurn(v, -2 / hz, 2 / hz, 1 / hz, true)
    assert(v.turnX < -0.65 && v.turnY > 0.65 && Math.hypot(v.turnX, v.turnY) <= 1)
    updateTurn(v, 2, -1, 1 / hz, false)
    assert(v.turnX === 0 && v.turnY === 0)
    updateTurn(v, 2 * Math.PI, 0, 1 / hz, true)
    assert(Math.abs(v.turnX) < 1e-9)
  }
  console.log('Directional blur, rest, wrap, refresh rates and disabled blur OK')
}
checkInjury()
checkTurns()
await import('./pose-check.mjs')
await import('./contact-check.mjs')
