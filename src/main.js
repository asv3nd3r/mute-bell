import { lang, tr, onLanguage } from './i18n.js'
import { createCapture } from './capture.js'
import { DisplayMotion, period } from './motion.js'
import { Arena, clamp, numeral } from './world.js'
import { ranking, periods } from './ranking.js'
import { onlineBoard } from './online.js'
import { project, key } from './project.js'
import { Sound } from './sound.js'
const $ = (s) => document.getElementById(s)
const canvas = $('view'),
  body = document.body
const touch = matchMedia('(pointer:coarse)').matches
const settings = {
  volume: 75,
  music: 88,
  quality: touch ? 'low' : 'auto',
  shaking: true,
  blur: true,
  sense: 85,
  muted: false,
}
const read = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('bell.' + k)) ?? f
  } catch {
    return f
  }
}
const save = (k, v) => {
  try {
    localStorage.setItem('bell.' + k, JSON.stringify(v))
  } catch {}
}
Object.assign(settings, read('settings', {}))
const board = ranking()
const online = onlineBoard({ project, key })
let record = board.record
let recent,
  range = 'all'
const audio = new Sound(syncSoundButton)
const capture = createCapture(canvas, audio, notice)
const formats = {
  ru: new Intl.NumberFormat('ru-RU').format,
  en: new Intl.NumberFormat('en-US').format,
}
const fmt = (value) => formats[lang()](value)
const ruPlural = new Intl.PluralRules('ru')
const stakes = { one: 'кол', few: 'кола', many: 'кольев' }
const loadError = () => tr(
  'Сцена не загрузилась. Проверьте соединение или файл игры и поддержку WebGL 2.',
  'Could not load the scene. Check your connection or game file and WebGL 2 support.',
)
const state = new Arena(onEvent)
const motion = new DisplayMotion()
let engine,
  startQueued = false,
  mode = 'menu',
  sub = null,
  previous = 0,
  noticeUntil = 0,
  grabUntil = 0,
  hurt = 0,
  hitter = 0,
  mark = 0,
  forcedHint = ['', ''],
  hintUntil = 0
const held = new Set()
const input = {
  sprint: false,
  shaking: settings.shaking,
  fire: false,
  firePressed: false,
  forward: 0,
  right: 0,
  dash: false,
  jump: false,
}
let keyX = 0,
  keyY = 0,
  edgeTurn = 0,
  freeMouse = false,
  lastUnlock = 0,
  dragging = false,
  wasLocked = false,
  joy = null,
  hand = null,
  trigger = null
function text(id, value) {
  const el = $(id)
  if (el.textContent !== String(value)) el.textContent = value
}
function notice(s, d = 1.65) {
  text('notice', s)
  noticeUntil = state.t + d
}
function hint(ru, en, d = 2) {
  forcedHint = [ru, en]
  hintUntil = state.t + d
}
const ranges = [...document.querySelectorAll('[data-range]')]
function showBoard() {
  const rows = board.list(range)
  record = board.record
  const local = board.persistent
    ? tr('На этом устройстве', 'On this device')
    : tr('До закрытия страницы', 'This session only')
  text('place', record ? local + tr('  ·  Лучший счёт ', '  ·  Best score ') + fmt(record) : local)
  for (const button of ranges) button.setAttribute('aria-pressed', String(button.dataset.range === range))
  online.show(range)
  $('noRuns').hidden = !!rows.length
  $('runs').hidden = !rows.length
  const table = $('runs').tBodies[0]
  table.replaceChildren()
  if (!rows.length) {
    text(
      'noRuns',
      range === 'all'
        ? tr('Завершите первую игру, чтобы увидеть результат.', 'Finish a run to see your score.')
        : tr('За этот период пока нет результатов.', 'No scores for this period yet.'),
    )
    return
  }
  const two = (n) => String(n).padStart(2, '0')
  for (const entry of rows) {
    const row = table.insertRow()
    const d = new Date(entry.at)
    if (entry.id === recent?.id) row.className = 'latest'
    const duration = Math.floor(entry.seconds / 60) + ':' + two(entry.seconds % 60)
    for (const value of [
      entry.rank,
      tr(
        two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + two(d.getFullYear() % 100),
        two(d.getMonth() + 1) + '/' + two(d.getDate()) + '/' + two(d.getFullYear() % 100),
      ),
      numeral(entry.wave),
      entry.kills,
      duration,
      fmt(entry.score),
    ])
      row.insertCell().textContent = value
  }
}
for (const button of ranges)
  button.onclick = () => {
    range = button.dataset.range
    showBoard()
  }
function syncSound() {
  audio.setMusicVolume(settings.music / 100)
  audio.setVolume(settings.muted ? 0 : settings.volume / 100)
  audio.setMusic(state.phase === 'fight' && !state.ended && mode !== 'menu' ? settings.music / 100 : 0)
  syncSoundButton()
}
function awaitingSound() {
  return mode === 'menu' && settings.music > 0 && audio.context?.state !== 'running'
}
function syncSoundButton() {
  const silent = settings.muted || !settings.volume || awaitingSound()
  $('listen').hidden = !awaitingSound() || startQueued || settings.muted || !settings.volume
  $('mute')
    .querySelector('use')
    .setAttribute('href', silent ? '#soundOff' : '#soundOn')
  $('mute').ariaLabel = $('mute').title = silent
    ? tr('Включить звук', 'Enable sound')
    : tr('Выключить звук', 'Mute')
}
function resetInputs() {
  held.clear()
  state.cancelFire()
  input.firePressed = false
  input.sprint = input.fire = input.jump = input.dash = false
  input.forward = input.right = 0
  keyX = keyY = edgeTurn = 0
  dragging = false
  joy = hand = trigger = null
  $('move').firstChild.style.transform = ''
}
function screen(next, tab = null) {
  mode = next
  sub = tab
  body.dataset.mode = mode
  $('menu').hidden = mode !== 'menu' || !!tab
  $('veil').hidden = mode === 'playing' || (mode === 'menu' && !tab)
  $('hud').hidden = mode !== 'playing'
  $('tools').hidden = mode === 'playing' || !!tab
  for (const k of ['pause', 'settings', 'guide', 'over', 'leaders'])
    $(k).hidden = tab ? k !== tab : k !== mode
  if (tab === 'leaders') showBoard()
  else online.close()
  $('record').hidden = !record || !!tab
  text('record', tr('Рекорд  ·  ', 'Best  ·  ') + fmt(record))
  if (next !== 'playing') {
    capture.stop()
    resetInputs()
    wasLocked = false
    if (document.pointerLockElement === canvas) document.exitPointerLock?.()
    document.activeElement?.blur()
  }
  if (next === 'menu') {
    if (startQueued) cancelStart()
    audio.setMusic(0)
  }
  if (next === 'pause') {
    audio.pause(true)
    text('session', tr('Волна ', 'Wave ') + numeral(state.wave) + tr('  ·  Счёт ', '  ·  Score ') + fmt(state.score))
  }
  syncSound()
  if (next === 'menu' && !document.hidden) {
    // Returning from play also silences the chapel when music is set to zero.
    if (audio.context) audio.menu(true)
    else listen()
  }
}
function free() {
  if (mode === 'playing' && !document.pointerLockElement) {
    freeMouse = true
    body.classList.add('fallback')
  }
}
function lock() {
  if (touch || document.pointerLockElement === canvas) return
  if (!canvas.requestPointerLock) {
    free()
    return
  }

  try {
    canvas.requestPointerLock()?.catch(free)
  } catch {
    free()
  }
}
function enter(restart) {
  if (mode === 'playing' || !engine) return
  audio.menu(false)
  audio.start().catch(() => {})
  if (restart) {
    state.reset()
    online.start()
    engine.reset()
    audio.reset()
    accumulator = 0
    motion.remember(state)
    hurt = mark = grabUntil = noticeUntil = hintUntil = 0
    text('pickup', '')
    if (touch) hint('Осмотритесь движением пальца справа', 'Drag on the right to look around', 3.8)
    else hint(
      'W A S D  ·  Движение　　　 ЛКМ  ·  Выстрел　　　 Shift  ·  Бег　　　 ПКМ  ·  Рывок',
      'W A S D  ·  Move　　　 Left click  ·  Fire　　　 Shift  ·  Sprint　　　 Right click  ·  Dash',
      2.67,
    )
  }
  screen('playing')
  canvas.focus()
  freeMouse = false
  body.classList.remove('fallback')
  lock()
  previous = performance.now()
  audio.pause(false)
}
function pause() {
  if (mode === 'playing') screen('pause')
}
function onEvent(name, b) {
  engine?.event(name, b, state.p)
  const p = state.p
  const e = b?.target || b
  const side = e?.x !== undefined ? Math.cos(p.yaw) * (e.x - p.x) - Math.sin(p.yaw) * (e.z - p.z) : 0
  const d = e?.x !== undefined ? Math.hypot(e.x - p.x, e.z - p.z) : 0
  const pan = clamp(side / (d || 1), -0.92, 0.92)
  const rear = d > 0 && Math.sin(p.yaw) * (e.x - p.x) + Math.cos(p.yaw) * (e.z - p.z) > 0
  switch (name) {
    case 'fight':
      if (state.wave === 1) hintUntil = Math.min(hintUntil, state.t + 1.65)
      syncSound()
      audio.play('bell')
      noticeUntil = 0
      break
    case 'rest':
      syncSound()
      notice(tr('Волна отражена', 'Wave cleared'), 2.2)
      hint('Подберите оставшиеся колья', 'Recover your stakes', 3.1)
      break
    case 'flinch':
      audio.play('flinch', pan, b.amount, rear)
      break
    case 'scuff':
      audio.play('scuff', p.badLeg * 0.25, 0.65 + 0.35 * p.limp)
      break
    case 'step':
      audio.play(
        'step',
        p.foot * (0.11 + 0.11 * p.limp),
        0.78 + 0.16 * p.run + 0.12 * p.landing + 0.15 * p.limp,
      )
      break
    case 'water':
    case 'chain':
    case 'breath':
    case 'mask':
    case 'rush':
      audio.play(
        name,
        pan,
        clamp(7 / (d || 1), 0.16, 1) * (state.phase === 'quiet' ? 1.14 : name === 'water' ? 0.61 : 1),
        rear,
        name === 'mask' || name === 'water' ? null : e,
      )
      break
    case 'warning':
    case 'crash':
      audio.play(name, pan, name === 'warning' ? 1 : clamp(6 / (d || 1), 0.15, 1.1), rear, e)
      break
    case 'spawn':
    case 'attack':
      if (name === 'spawn')
        audio.play('break', pan, clamp(8 / (d || 1), 0.2, 1) * (e.ambush ? 0.34 : 1), rear, e)
      audio.play(name, pan, clamp(5 / (d || 1), 0.19, 1), rear, e)
      break
    case 'impact':
      mark = 0.19
      $('mark').style.color = e.dead ? '#ff3c20' : b.crit ? '#ffb65b' : '#ffe5cb'
      audio.play(b.crit ? 'crit' : 'hit', pan, clamp(8 / (d || 1), 0.48, 1))
      if (e.dead) {
        audio.play('die', pan, clamp(6 / (d || 1), 0.34, 1), rear, e)
        text(
          'pickup',
          (b.crit ? tr('Маска   ·   ', 'Mask hit   ·   ') : '') +
            '+' +
            fmt((e.points + (b.crit ? 50 : 0)) * Math.min(state.combo, 5)),
        )
        grabUntil = state.t + 0.8
        if (state.kills === 1) hint('Пройдите по светящимся кольям, чтобы забрать их', 'Walk over glowing stakes to collect them', 4.25)
      }
      break
    case 'miss':
      audio.play(b.y < 0.14 ? 'water' : 'miss', pan, clamp(5 / (d || 1), 0.16, 0.73), rear)
      break
    case 'pickup':
      audio.play('pickup')
      text('pickup', '+' + b.gain + '  ' + tr(stakes[ruPlural.select(b.gain)], b.gain === 1 ? 'stake' : 'stakes'))
      grabUntil = state.t + 0.9
      break
    case 'hurt':
      audio.play('hurt')
      hurt = 1
      hitter = Math.atan2(b.x - p.x, p.z - b.z)
      break
    case 'mercy':
      audio.play('pickup')
      text('pickup', tr('Последний запас  +2', 'Emergency stakes  +2'))
      grabUntil = state.t + 1.3
      break
    case 'refill':
      audio.refill()
      break
    case 'dash':
    case 'empty':
    case 'shoot':
      audio.play(name)
      break
    case 'over':
      recent = board.finish(state)
      online.finish(state)
      record = board.record
      range = 'all'
      text(
        'stats',
        tr('Волна ', 'Wave ') + numeral(state.wave)
          + tr('   ·   Убито ', '   ·   Kills ') + state.kills
          + tr('   ·   Счёт ', '   ·   Score ') + fmt(state.score),
      )
      text('best', tr('Рекорд   ', 'Personal best   ') + fmt(record))
      audio.play('bell', 0, 0.5)
      screen('over')
      break
  }
}
for (const k of ['volume', 'sense', 'music', 'quality', 'shaking', 'blur']) {
  const el = $(k)
  if (el.type === 'checkbox') el.checked = settings[k]
  else el.value = settings[k]
  el.addEventListener('input', () => {
    settings[k] = k === 'quality' ? el.value : el.type === 'checkbox' ? el.checked : +el.value
    if (k === 'quality') engine?.resize(settings.quality)
    if (k === 'volume') settings.muted = false
    syncSound()
    if (k === 'volume' || k === 'music') listen()
    save('settings', settings)
  })
}
function listen() {
  if (mode !== 'menu' || document.hidden || startQueued || settings.muted || !settings.volume || !settings.music) return
  audio.menu(true)
  syncSoundButton()
}
// Keep the sound button and Play in charge of their own first gesture.
function unlockMenu(e) {
  if (mode !== 'menu' || (audio.menuSession && audio.context?.state === 'running')) return
  if (e.target.closest?.('#mute, #play, [data-home]')) return
  if (e.type === 'keydown' && (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Enter')) return
  listen()
}
for (const event of ['pointerdown', 'touchend', 'click', 'keydown'])
  document.addEventListener(event, unlockMenu, { capture: true, passive: true })
$('mute').onclick = () => {
  if (settings.volume === 0) {
    $('volume').value = settings.volume = 75
    settings.muted = false
  } else settings.muted = !awaitingSound() && !settings.muted
  syncSound()
  listen()
  save('settings', settings)
}
$('fullscreen').hidden = !(body.requestFullscreen || body.webkitRequestFullscreen)
$('fullscreen').onclick = async () => {
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement)
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document)
    else await (body.requestFullscreen || body.webkitRequestFullscreen).call(body)
  } catch {}
}
$('again').onclick = () => enter(true)
$('resume').onclick = () => enter(false)
$('pauseGame').onclick = pause
document
  .querySelectorAll('[data-panel]')
  .forEach((el) => (el.onclick = () => screen(mode, el.dataset.panel)))
document.querySelectorAll('[data-home]').forEach((el) => (el.onclick = () => screen('menu')))
document.querySelectorAll('[data-back]').forEach((el) => (el.onclick = () => screen(mode)))
document.addEventListener('pointerlockerror', free)
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === canvas) {
    if (mode !== 'playing') {
      document.exitPointerLock()
      return
    }
    wasLocked = true
    freeMouse = false
    edgeTurn = 0
    body.classList.remove('fallback')
  } else if (wasLocked) {
    lastUnlock = performance.now()
    wasLocked = false
    pause()
  }
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (startQueued) {
      cancelStart()
      audio.pause(true)
    }
    pause()
  } else if (mode === 'menu' && !audio.menuSession) listen()
})
window.addEventListener('blur', pause)
window.addEventListener('resize', () => engine?.resize(settings.quality))
window.addEventListener('keydown', (e) => {
  if (e.repeat || e.isComposing) return
  if (e.target?.closest?.('input:not([type="range"]):not([type="checkbox"]), textarea, [contenteditable="true"]')) return
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (sub) screen(mode)
    else if (mode === 'playing') pause()
    else if (mode === 'pause' && performance.now() - lastUnlock > 280) enter(false)
    return
  }
  if (mode !== 'playing') {
    if (e.code === 'Enter' && !sub && !e.target.closest('button')) {
      if (mode === 'menu') play()
      else enter(mode !== 'pause')
    }
    return
  }
  if (e.code === 'KeyV' && !e.ctrlKey && !e.altKey && !e.metaKey) {
    e.preventDefault()
    capture.toggle()
    return
  }
  if (e.code === 'Space') {
    e.preventDefault()
    input.jump = true
  }
  if (e.code === 'KeyF' && !held.has(e.code)) input.firePressed = true
  held.add(e.code)
})
window.addEventListener('keyup', (e) => held.delete(e.code))
const look = (dx, dy, s = 1) => {
  const p = state.p,
    scale = settings.sense * 0.000024 * s
  p.yaw -= dx * scale
  p.pitch = clamp(p.pitch - dy * scale, -1.38, 1.31)
}
window.addEventListener('mousemove', (e) => {
  if (mode !== 'playing') return
  const captured = document.pointerLockElement === canvas
  if (!captured && freeMouse) {
    const k = clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1)
    edgeTurn = Math.sign(k) * clamp((Math.abs(k) - 0.935) / 0.065, 0, 1)
  }
  if ((captured || dragging || freeMouse) && Math.abs(e.movementX) < 900 && Math.abs(e.movementY) < 600)
    look(e.movementX, e.movementY)
})
document.documentElement.addEventListener('mouseleave', () => {
  edgeTurn = 0
})
canvas.addEventListener('contextmenu', (e) => e.preventDefault())
canvas.addEventListener('pointerdown', (e) => {
  if (mode !== 'playing') return
  if (e.pointerType === 'touch') {
    e.preventDefault()
    if (!hand) hand = { id: e.pointerId, x: e.clientX, y: e.clientY }
  }
})
// Each mouse button must work while the other is down. Pointerdown/up
// alone only fire for the first button pressed and the last released.
canvas.addEventListener('mousedown', (e) => {
  if (mode !== 'playing' || e.sourceCapabilities?.firesTouchEvents) return
  if (!document.pointerLockElement) lock()
  dragging = true
  if (e.button === 0 && !input.fire) input.fire = input.firePressed = true
  if (e.button === 2) input.dash = true
})
$('move').onpointerdown = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  joy = { id: e.pointerId, x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5, a: 0, b: 0 }
  touchMove(e)
}
function touchMove(e) {
  if (mode !== 'playing') return
  if (hand?.id === e.pointerId) {
    look(e.clientX - hand.x, e.clientY - hand.y, 2.65)
    hand.x = e.clientX
    hand.y = e.clientY
  }
  if (joy?.id === e.pointerId) {
    const x = e.clientX - joy.x,
      y = e.clientY - joy.y,
      m = Math.max(33, Math.hypot(x, y))
    joy.a = x / m
    joy.b = -y / m
    $('move').firstChild.style.transform = 'translate(' + 33 * joy.a + 'px,' + -33 * joy.b + 'px)'
  }
}
$('shoot').onpointerdown = (e) => {
  if (mode !== 'playing' || trigger !== null) return
  trigger = e.pointerId
  input.firePressed = true
}
$('dodge').onpointerdown = () => (input.dash = true)
window.addEventListener('pointermove', touchMove)
window.addEventListener('mouseup', (e) => {
  if (e.sourceCapabilities?.firesTouchEvents) return
  dragging = !!e.buttons
  if (e.button === 0) input.fire = false
})
function release(e) {
  if (e.pointerType === 'mouse') {
    dragging = false
    input.fire = false
  }
  if (trigger === e.pointerId) trigger = null
  if (joy?.id === e.pointerId) {
    joy = null
    $('move').firstChild.style.transform = ''
  }
  if (hand?.id === e.pointerId) hand = null
}
window.addEventListener('pointerup', release)
window.addEventListener('pointercancel', release)
const pips = Array.from({ length: 18 }, () => $('pips').appendChild(document.createElement('i')))
let shownAmmo = -1,
  shownScore = -1
function hud(dt) {
  const p = state.p,
    t = state.t
  const quiet = state.phase === 'quiet'
  if ($('hud').classList.contains('quiet') !== quiet) $('hud').classList.toggle('quiet', quiet)
  text('waveTag', tr('Волна ', 'Wave ') + numeral(state.wave))
  text(
    'remaining',
    state.phase === 'rest'
      ? tr('До следующей  ', 'Next wave in  ') + Math.ceil(state.timer)
      : state.phase === 'fight'
        ? tr('Осталось  ', 'Enemies left  ') + state.remaining
        : '',
  )
  text('hp', p.hp)
  if (shownAmmo !== p.ammo) {
    shownAmmo = p.ammo
    text('bolts', p.ammo)
    for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('lit', i < p.ammo)
    $('bolts').style.color = p.ammo <= 3 ? '#ff7958' : ''
  }
  if (shownScore !== state.score) {
    shownScore = state.score
    text('points', fmt(state.score))
  }
  text('combo', state.combo > 1 ? tr('Серия ×', 'Combo ×') + Math.min(state.combo, 5) : '')
  $('bar').firstChild.style.width = p.hp + '%'
  $('dash').style.opacity = p.dashCD > 0 ? 0.22 + 0.36 * (1 - p.dashCD / 1.7) : 1
  const fall = state.collapse
  $('cavein').style.opacity = fall && Math.hypot(p.x - fall.x, p.z - fall.z) < fall.radius + 0.25 ? 1 : 0
  $('notice').style.opacity = t < noticeUntil ? 1 : 0
  $('pickup').style.opacity = t < grabUntil ? 1 : 0
  $('blood').style.opacity = clamp((28 - p.hp) * 0.014 + hurt * 0.9, 0, 1)
  $('shade').style.opacity = engine.enhance ? 0 : 0.15 + 0.69 * engine.vision.fear
  $('pulse').style.opacity = engine.flashTime * 0.52
  $('direction').style.opacity = hurt
  $('direction').style.transform = 'translate(-50%,-50%) rotate(' + (hitter + p.yaw) + 'rad)'
  $('mark').style.opacity = mark > 0 ? 1 : 0
  $('cross').style.transform = 'translate(-50%,-50%) scale(' + (1 + engine.kick * 0.64) + ')'
  hurt = Math.max(0, hurt - dt * 1.9)
  mark -= dt
  const noLock =
    freeMouse && !touch && !document.pointerLockElement && t > 2.9 && t < 5.2 && !state.kills && !dragging
  text(
    'hint',
    p.ammo === 0
      ? tr('Найдите колья   ·   Запас через ', 'Find stakes   ·   Resupply in ') + Math.ceil(state.rescue)
      : noLock
        ? tr('Для разворота подведите мышь к краю экрана или используйте стрелки', 'Move the cursor to the edge or use the arrow keys to turn')
        : t < hintUntil
          ? tr(forcedHint[0], forcedHint[1])
          : '',
  )
}
const motes = $('motes'),
  ctx = motes.getContext('2d')
const dust = Array.from({ length: 120 }, () => [Math.random(), Math.random(), Math.random(), Math.random()])
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let lastDust = -100
function embers(now) {
  if (reduced.matches) {
    if (motes.width) motes.width = 0
    return
  }
  if (document.hidden || now - lastDust < 40) return
  lastDust = now
  if (motes.width !== innerWidth || motes.height !== innerHeight) {
    motes.width = innerWidth
    motes.height = innerHeight
  }
  const w = motes.width,
    h = motes.height,
    t = now * 0.001
  ctx.clearRect(0, 0, w, h)
  // Anchor the lights to the cover's own coordinate system, including the
  // two different object positions used by the desktop and portrait layouts.
  const s = Math.max(w / 1672, h / 941),
    narrow = w <= h * 1.2
  const x0 = (w - 1672 * s) * (narrow ? 0.63 : 0.52),
    y0 = (h - 941 * s) * (narrow ? 0.5 : 0.47)
  ctx.save()
  ctx.translate(x0, y0)
  ctx.scale(s, s)
  ctx.globalCompositeOperation = 'lighter'
  function light(x, y, rx, ry, color, alpha) {
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.translate(x, y)
    ctx.scale(rx, ry)
    const bloom = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    bloom.addColorStop(0, color)
    bloom.addColorStop(1, 'rgba(115,12,0,0)')
    ctx.fillStyle = bloom
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  const breath = 0.5 - 0.5 * Math.cos(t * 1.52),
    spark = breath ** 4
  light(1021, 304, 108, 90, '#f02d0d', 0.025 + 0.32 * spark)
  light(1021, 304, 196, 3, '#ff3b0d', 0.05 + 0.52 * spark)
  light(1021, 304, 8, 23, '#ffd58a', 0.15 + 0.46 * spark)
  for (const [x, y, r] of [
    [1644, 588, 96],
    [1582, 642, 76],
    [1377, 740, 96],
    [1314, 813, 84],
    [81, 726, 35],
  ]) {
    const flicker =
      0.16 +
      0.06 * Math.sin(6.71 * t + x) +
      0.043 * Math.cos(13.2 * t + y) +
      0.033 * Math.sin(21.7 * t + x + y)
    light(x, y, r, r * 1.35, '#ffab43', flicker)
  }
  ctx.restore()
  for (const [x, y, k, a] of dust) {
    const u = (x + 0.017 * Math.sin(t * 0.35 + a * 23)) * w,
      v = (1 - ((y + 0.009 * t * (1 + k)) % 1)) * h
    ctx.globalAlpha = (0.32 + 0.28 * Math.sin(2 * k * t + a * 85)) * (u < w * 0.49 ? 0.5 : 1)
    ctx.fillStyle = a < 0.48 ? '#ee8a4d' : '#c8c9bd'
    ctx.fillRect(u, v, k * 1.9 + 0.36, k * 2.9 + 0.4)
  }
}
let accumulator = 0
function frame(now) {
  const elapsed = clamp((now - previous) * 0.001, 0, 0.4)
  previous = now
  if (mode === 'playing' && engine) {
    const dt = Math.min(0.09, elapsed)
    input.sprint =
      held.has('ShiftLeft') || held.has('ShiftRight') || !!(joy && Math.hypot(joy.a, joy.b) > 0.91)
    input.shaking = settings.shaking
    input.forward = +held.has('KeyW') - held.has('KeyS') + (joy?.b || 0)
    input.right = +held.has('KeyD') - held.has('KeyA') + (joy?.a || 0)
    // Integrate only rate-based inputs. Pointer deltas have already been
    // applied in full and never enter either of these filters.
    const tx = (+held.has('ArrowRight') - held.has('ArrowLeft') + edgeTurn * 1.75) * 840
    const ty = (+held.has('ArrowDown') - held.has('ArrowUp')) * 600
    const kx = !tx || tx * keyX < 0 ? 36 : 18
    const ky = !ty || ty * keyY < 0 ? 36 : 18
    const dx = (tx - keyX) * (1 - Math.exp(-dt * kx))
    const dy = (ty - keyY) * (1 - Math.exp(-dt * ky))
    keyX += dx
    keyY += dy
    look(tx * dt - dx / kx, ty * dt - dy / ky)
    accumulator += dt
    while (accumulator >= period) {
      if (accumulator < 2 * period) motion.remember(state)
      // Latch even a complete click between frames, then consume it exactly once.
      state.tick(period, input)
      input.firePressed = input.dash = input.jump = false
      accumulator -= period
    }
    audio.orient(state.p)
    audio.direct(
      state.ended ? 'dead' : state.phase,
      state.wave,
      state.remaining,
      state.t,
      state.tension,
      dt,
      state.p.hp,
    )
    engine.render(motion.sample(state, accumulator), dt, settings)
    engine.adaptive(elapsed)
    hud(dt)
  } else if (mode === 'menu' && !sub) embers(now)
  requestAnimationFrame(frame)
}
onLanguage(() => {
  shownScore = -1
  text('record', tr('Рекорд  ·  ', 'Best  ·  ') + fmt(record))
  // A language change can happen while paused. Clear transient notices
  // from the previous locale and reformat the HUD on the next game tick.
  noticeUntil = grabUntil = 0
  if (!$('issue').hidden) text('issue', loadError())
  if (sub === 'leaders') showBoard()
  if (startQueued) $('play').firstChild.firstChild.data = tr('Загрузка…', 'Loading…')
  syncSound()
})
const linkedPeriod = new URL(location.href).searchParams.get('board')
if (periods.includes(linkedPeriod)) {
  range = linkedPeriod
  screen('menu', 'leaders')
} else screen('menu')
requestAnimationFrame(frame)
async function prepare() {
  try {
    const { Engine } = await import('./visual.js')
    const scene = new Engine(canvas)
    await scene.prepare(state, settings)
    engine = scene
    if (BELL_QA) window.qa = { engine, state, audio, enter, settings, frame, screen, input, hud, onEvent }
    if (startQueued) {
      cancelStart()
      if (!sub && !document.hidden) enter(true)
    }
  } catch (e) {
    console.error(e)
    audio.pause(true)
    cancelStart()
    $('play').disabled = true
    $('issue').hidden = false
    text('issue', loadError())
  }
}
function cancelStart() {
  startQueued = false
  $('play').firstChild.firstChild.data = tr('Начать игру', 'Start game')
}
function play() {
  if (startQueued || $('play').disabled) return
  if (!engine) {
    startQueued = true
    audio.menu(false)
    $('play').firstChild.firstChild.data = tr('Загрузка…', 'Loading…')
    audio.start().catch(() => {})
    syncSound()
    return
  }
  enter(true)
}
$('play').onclick = play
setTimeout(prepare, 0)
