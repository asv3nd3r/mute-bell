// Every audible source is a local ElevenLabs recording. The Web Audio graph
// handles placement, reflection, perspective and dynamics only.
const between = (x, a, b) => Math.max(a, Math.min(x, b))
const unit = (x) => between(x, 0, 1)
const random = () => Math.random() * 2 - 1

// Keep the first click from flooding a slow connection with 54 simultaneous
// requests. The menu can play as soon as its own recordings are decoded.
const hosted = typeof BELL_SITE !== 'undefined' && BELL_SITE
const menuSounds = ['voices', 'bell', 'ambience', 'vault', 'tollSub']
const waiting = []
let inFlight = 0
async function download(url) {
  if (inFlight >= 5) await new Promise((resume) => waiting.push(resume))
  else inFlight++
  try {
    for (let attempt = 0; ; attempt++) {
      try {
        const res = await fetch(url, { priority: 'low', cache: attempt ? 'reload' : 'default' })
        if (!res.ok) throw Error('Audio unavailable')
        return await res.arrayBuffer()
      } catch (error) {
        if (attempt) throw error
        await new Promise((resolve) => setTimeout(resolve, 750))
      }
    }
  } finally {
    if (waiting.length) waiting.shift()()
    else inFlight--
  }
}

// Read each lazy URL once, when the corresponding decoder is ready. Passing
// the entire embedded bank through fetch() makes the browser parse megabytes
// of URL text on the same turn as the first frame.
async function bytes(path) {
  const url = globalThis.BELL_AUDIO?.[path] || path
  if (url.startsWith('data:')) {
    const comma = url.indexOf(',')
    if (url.slice(0, comma).endsWith(';base64')) {
      const encoded = url.slice(comma + 1)
      if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded).buffer
      const binary = atob(encoded)
      const data = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) data[i] = binary.charCodeAt(i)
      return data.buffer
    }
  }
  if (hosted) return download(url)
  const res = await fetch(url, path.endsWith('.json') ? { cache: 'no-store' } : undefined)
  if (!res.ok) throw Error('Audio unavailable')
  return res.arrayBuffer()
}

const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0))
const firstSounds = ['drip', 'blastA', 'step', 'ambience', 'voices', 'abyss', 'bell', 'chain', 'vault', 'whisper']

// Take, start offset in seconds, linear gain, optional speed. The offset aligns the recorded
// transient with the simulated action, independent of the leading MP3 silence.
const takes = {
  shoot: [
    ['blastA', 0.017, 0.96],
    ['blastB', 0.001, 0.82],
    ['blastC', 0.021, 1.04],
  ],
  // Parts of one short gesture. Keep the air and grain away from the
  // sharp transients at the end of the original recordings.
  refill: [['dash', 0.066, 0.176, 0.763]],
  grain: [
    ['latchB', 0.194, 0.69, 0.752],
    ['latchB', 0.217, 0.64, 0.68],
  ],
  wood: [['stone', 0.032, 0.54, 0.758]],
  tick: [
    ['latchA', 0.157, 0.29, 0.93],
    ['latchA', 0.295, 0.34, 0.957],
  ],
  rebound: [['gather', 0.457, 0.96, 1.104]],
  hit: [
    ['impactA', 0.198, 0.59],
    ['impactB', 0.085, 0.72],
    ['hit', 0.002, 0.51],
  ],
  fracture: [['fracture', 0.001, 0.32]],
  miss: [['stone', 0.021, 0.63]],
  attack: [['attack', 0, 0.61]],
  crawler: [['crawler', 0.003, 0.39]],
  warden: [['warden', 0.093, 0.39]],
  die: [
    ['deathA', 0.001, 0.26],
    ['deathB', 0.053, 0.43],
    ['die', 0.014, 0.22],
  ],
  hurt: [['hurt', 0.085, 1.11]],
  break: [['fissure', 0.215, 1.02]],
  rubble: [['rubble', 0.121, 1.48]],
  warning: [['warning', 0, 0.74]],
  crash: [['crash', 0.016, 0.76]],
  whisper: [['whisper', 0.49, 8.9]],
  shriek: [['shriek', 0.162, 0.49]],
  bones: [['bones', 0.08, 0.54]],
  stagger: [['stagger', 0.081, 0.47]],
  pulse: [['pulse', 0.004, 0.29]],
  drag: [['drag', 0.29, 1.24]],
  growl: [['growl', 0.035, 2.54]],
  firstRoar: [['inferno', 0.105, 0.69]],
  titan: [['bellow', 0.132, 0.68]],
  screech: [['screech', 0.019, 0.41]],
  howl: [['howling', 0.094, 0.34]],
  rumble: [['tollSub', 0.219, 1.08]],
  flinch: [['gasp', 0.118, 1.17]],
  chain: [['chain', 0.209, 1.76]],
  breath: [['breath', 0.057, 1.26]],
  rush: [['rush', 0.001, 0.27]],
  mask: [['mask', 0.016, 0.33]],
  spawn: [['rise', 0.362, 0.83]],
  water: [
    ['waterA', 0.03, 0.48],
    ['waterB', 0, 1.35],
  ],
  step: [
    ['bootA', 0.012, 0.38],
    ['bootB', 0, 0.78],
    ['step', 0.084, 0.43],
  ],
  // Smooth sections of stone friction, cut before the claws catch at
  // 1.45 and 2.025 s. No heel strike on the trailing foot.
  scuff: [
    ['drag', 1.085, 1.8, 0.735],
    ['drag', 1.748, 1.02, 0.615],
    ['drag', 1.132, 1.74, 0.665],
  ],
  sole: [
    ['bootB', 0.066, 3.55, 0.815],
    ['step', 0.226, 2.13, 0.765],
  ],
  skim: [
    ['waterA', 0.391, 0.26, 0.885],
    ['waterB', 0.146, 0.81, 0.862],
  ],
  dash: [['dash', 0.094, 0.59]],
  empty: [['empty', 0.019, 0.45]],
  pickup: [['gather', 0.45, 1.69]],
  exhale: [['exhale', 0.053, 0.59]],
  drip: [['drip', 0.085, 0.97]],
  bell: [['bell', 0.036, 1.03]],
}
const spacing = {
  refill: 0.37,
  bell: 0.35,
  die: 0.17,
  step: 0.125,
  scuff: 0.3,
  attack: 0.14,
  spawn: 0.34,
  breath: 1.4,
  rush: 0.55,
  chain: 0.37,
  mask: 0.21,
  water: 0.18,
  drip: 0.38,
  hurt: 0.27,
  break: 0.19,
  warning: 0.11,
  crash: 0.115,
  whisper: 11,
  drag: 8,
  shriek: 14,
  growl: 8,
  flinch: 2.35,
}
const sends = {
  refill: 0.14,
  shoot: 0.46,
  hit: 0.23,
  miss: 0.57,
  bell: 0.53,
  mask: 0.42,
  chain: 0.56,
  step: 0.16,
  scuff: 0.093,
  water: 0.28,
  breath: 0.17,
  exhale: 0.08,
  hurt: 0.09,
  drip: 0.26,
  spawn: 0.52,
  break: 0.42,
  warning: 0.29,
  crash: 0.56,
  whisper: 0.16,
  shriek: 0.92,
  pulse: 0,
  growl: 0.37,
  drag: 0.53,
  flinch: 0.045,
}
function gain(ac, dest, value = 1) {
  const g = ac.createGain()
  g.gain.value = value
  g.connect(dest)
  return g
}
function slide(param, to, seconds, at) {
  param.cancelScheduledValues(at)
  param.setTargetAtTime(to, at, seconds)
}

// A short stereo impulse with separate early stone reflections and a damped tail.
function room(ac) {
  const sr = ac.sampleRate
  const ir = ac.createBuffer(2, Math.ceil(sr * 2.16), sr)
  const first = Math.floor(0.027 * sr)
  const decay = Math.exp(-3.18 / sr)
  for (let c = 0; c < 2; c++) {
    const v = ir.getChannelData(c)
    let low = 0
    let level = Math.exp((-3.18 * first) / sr)
    for (let i = first; i < v.length; i++, level *= decay) {
      const t = i / sr
      low += (0.48 / (1 + t * 1.8)) * (random() - low)
      v[i] = low * level * unit((t - 0.027) * 22)
    }
    ;[0.029, 0.043, 0.065, 0.084, 0.113, 0.172].forEach((t, i) => {
      v[Math.round((t + random() * 0.004) * sr)] = ((i % 2 ? -1 : 1) * 4.6) / (i + 1)
    })
  }
  return ir
}

// Fold the first 800 ms into the tail in place. Start at the loop point
// instead of copying the rest of each long stereo bed into a second buffer.
function seamless(input) {
  const count = Math.floor(Math.min(input.length / 8, input.sampleRate * 0.8))
  const length = input.length - count
  for (let c = 0; c < input.numberOfChannels; c++) {
    const src = input.getChannelData(c)
    for (let j = 0; j < count; j++) {
      const a = (j / count) * Math.PI * 0.5
      src[length + j] = src[length + j] * Math.cos(a) + src[j] * Math.sin(a)
    }
  }
  return count / input.sampleRate
}

// Soft ceiling after the compressor. The linear part leaves quiet details untouched.
function ceiling(ac, destination) {
  const node = ac.createWaveShaper()
  node.curve = Float32Array.from({ length: 4097 }, (_, i) => {
    const x = (i - 2048) / 2048
    return Math.abs(x) < 0.65 ? x : Math.sign(x) * (0.65 + 0.25 * Math.tanh((Math.abs(x) - 0.65) / 0.25))
  })
  // Keep just over a decibel in reserve for inter-sample peaks at full volume.
  node.connect(gain(ac, destination, 0.87))
  return node
}

// The sustained choir is D3 and the bell's strongest partial is D4. An
// eight-bar call and answer at 50 BPM, with a different ending on each pass.
// All pitches come from the recordings. No game events or random numbers.
function menuScore(ac, samples, pending, mix, volume) {
  const sources = new Set()
  let stopped = false
  // Join the current phrase as each recording arrives. A late response must
  // never restart the theme after the player has entered the chapel.
  function whenReady(key, play) {
    if (samples[key]) return play(samples[key])
    pending.get(key)?.then(() => {
      if (!stopped && samples[key]) play(samples[key])
    })
  }
  const fade = gain(ac, mix, 0)
  const level = gain(ac, fade, volume)
  const veil = ac.createBiquadFilter()
  veil.type = 'lowpass'
  veil.frequency.value = 1750
  veil.Q.value = -5
  veil.connect(level)
  const start = ac.currentTime + 0.025
  fade.gain.setValueAtTime(0, start)
  fade.gain.linearRampToValueAtTime(1, start + 2.5)
  const voice = (key, rate, pan) => {
    const node = ac.createBufferSource()
    node.buffer = samples[key]
    node.playbackRate.value = rate
    const position = ac.createStereoPanner()
    position.pan.value = pan
    const amp = gain(ac, position, 0)
    position.connect(key === 'ambience' ? level : veil)
    node.connect(amp)
    sources.add(node)
    node.onended = () => sources.delete(node)
    return [node, amp.gain]
  }
  for (const [key, rate, weight] of [['ambience', 0.92, 1.07], ['vault', 0.79, 0.047]]) {
    whenReady(key, (buffer) => {
      const [node, amp] = voice(key, rate, 0)
      // The original ambience buffers already have a crossfade in their tails.
      node.loopStart = Math.floor(Math.min(buffer.length / 8, ac.sampleRate * 0.8)) / ac.sampleRate
      node.loopEnd = buffer.duration
      node.loop = true
      const at = Math.max(start, ac.currentTime + 0.01)
      amp.setValueAtTime(0, at)
      amp.linearRampToValueAtTime(weight, at + 0.8)
      node.start(at, node.loopStart)
    })
  }
  let bar = start, answer = false
  function phrase() {
    if (ac.currentTime + 2 < bar) return
    bar = Math.max(bar, ac.currentTime + 0.01)
    const note = (beat, semitones, beats, weight, pan, key = 'voices') => {
      const due = bar + beat * 1.2
      whenReady(key, (buffer) => {
        const at = Math.max(due, ac.currentTime + 0.01)
        const late = at - due
        const rate = 2 ** (semitones / 12)
        const sung = key === 'voices'
        const offset = (sung ? 0.34 : 0.075) + late * rate
        const length = Math.min(beats * 1.2 - late, (buffer.duration - offset) / rate)
        if (length < 0.15) return
        const [node, amp] = voice(key, rate, pan)
        amp.setValueAtTime(0, at)
        amp.linearRampToValueAtTime(weight, at + Math.min(sung ? 0.72 : 0.061, length * 0.4))
        amp.setValueAtTime(weight, at + length * 0.62)
        amp.linearRampToValueAtTime(0, at + length)
        node.start(at, offset, length * rate)
      })
    }
    note(0.12, 0, 5, 0.17, -0.32, 'bell')
    note(0.3, -4, 4, 0.115, 0.16, 'tollSub')
    note(0.1, -12, 8, 0.135, 0.17)
    note(0.6, 0, 4.2, 0.27, -0.16)
    note(4, 1, 2.5, 0.205, 0.14)
    note(6, -2, 2.9, 0.225, -0.12)
    note(8, 0, 5.4, 0.27, 0.09)
    note(8.3, -5, 5, 0.105, -0.26)
    note(14, -5, 6, 0.122, 0.36, 'bell')
    note(16, -5, 5, 0.23, 0.15)
    note(19.5, -2, 3.5, 0.21, -0.19)
    note(22, answer ? 3 : 1, 3, 0.205, 0.14)
    note(24, -12, 6, 0.15, -0.12)
    note(24.2, 0, 5, 0.255, 0.06)
    if (answer) note(26, 0, 4.7, 0.104, -0.29, 'bell')
    answer = !answer
    bar += 32 * 1.2
  }
  phrase()
  const timer = setInterval(phrase, 1000)
  return {
    level,
    stop() {
      stopped = true
      clearInterval(timer)
      const now = ac.currentTime, value = fade.gain.value
      fade.gain.cancelScheduledValues(now)
      fade.gain.setValueAtTime(value, now)
      fade.gain.setTargetAtTime(0, now, 0.022)
      for (const source of sources) source.stop(ac.currentTime + 0.132)
    },
  }
}

export class Sound {
  constructor(onStateChange) {
    this.onStateChange = onStateChange
    this.volume = 0.78
    this.music = 0
    this.musicVolume = 0.88
    this.paused = false
    this.samples = {}
    this.decoding = new Map()

    this.context = null
    this.active = new Set()
    this.gesture = new Set()
    this.spatial = new Map()
    this.roars = new Set()
    this.manifest = bytes('./audio/eleven.json')
      .then((data) => JSON.parse(new TextDecoder().decode(data)))
      .catch(() => ({}))
    this.reset()
  }

  reset() {
    if (this.menuSession) this.menu(false)
    this.wave = 1
    this.phase = ''
    this.music = 0
    this.last = {}
    this.variant = {}
    this.nextPulse = 0
    this.nextScare = 0
    this.lastScare = null
    this.criticalHealth = false
    this.blockUntil = 0
    this.roarAfter = 0
    this.subAfter = 0
    this.nextMonk = 'howl'

    this.sceneTime = 0
    this.cues = new Set()
    this.controlTick = 0
    this.queuedWave = 1
    const ac = this.context
    if (!ac) return
    this._stopScore()
    this._stopIntro()
    for (const source of this.active) source.stop()
    this.active.clear()
    this.gesture.clear()
    this.spatial.clear()
    this.roars.clear()
    slide(this.score.gain, 0, 0.01, ac.currentTime)
    slide(this.air.gain, 0.48, 0.035, ac.currentTime)
    slide(this.vault.gain, 0.08, 0.024, ac.currentTime)
    slide(this.duck.gain, 1, 0.017, ac.currentTime)
    slide(this.spaceForDanger.gain, 1, 0.01, ac.currentTime)
    slide(this.flinchBed.gain, 1, 0.01, ac.currentTime)
    slide(this.hearing.frequency, 19000, 0.008, ac.currentTime)
    slide(this.impact.gain, 1, 0.008, ac.currentTime)
  }

  async start() {
    const Context = window.AudioContext || window.webkitAudioContext
    if (!Context) return
    this.paused = false
    clearTimeout(this.suspendTimer)
    const menu = this.menuSession
    if (!this.context) {
      const ac = (this.context = new Context({ latencyHint: 'interactive' }))
      if (this.onStateChange) ac.addEventListener('statechange', this.onStateChange)
      this._setup(ac)
    }
    const ac = this.context
    slide(this.output.gain, this.volume, 0.018, ac.currentTime)
    // A browser can keep this promise pending until the first user gesture.
    // Do not fetch the entire sound bank while waiting in the menu.
    if (ac.state !== 'running') await ac.resume()
    if (menu) {
      if (menu !== this.menuSession) return
      return this.menuReady ??= this._load(ac, true)
    }
    return this.ready ??= this._load(ac)
  }

  _setup(ac) {
    this.output = gain(ac, ac.destination, this.volume)
    const limiter = ac.createDynamicsCompressor()
    limiter.threshold.value = -8
    limiter.knee.value = 6
    limiter.ratio.value = 8
    limiter.attack.value = 0.002
    limiter.release.value = 0.135
    limiter.connect(ceiling(ac, this.output))
    this.mix = limiter
    // The player's breath, bones and pulse stay close and clear during a blow.
    // Only the chapel and the band are briefly muffled.
    this.hearing = ac.createBiquadFilter()
    this.hearing.type = 'lowpass'
    this.hearing.Q.value = -4.5
    this.hearing.frequency.value = 19000
    this.hearing.connect(limiter)
    this.impact = gain(ac, this.hearing)
    this.flinchBed = gain(ac, this.impact)
    this.spaceForDanger = gain(ac, this.flinchBed)
    this.score = gain(ac, this.spaceForDanger, this.music)
    this.intro = gain(ac, this.flinchBed, this.musicVolume)
    this.air = gain(ac, this.flinchBed, 0.42)
    this.duck = gain(ac, this.score)
    this.fx = ac.createGain()
    this.world = gain(ac, this.fx)
    this.verb = ac.createConvolver()
    this.verb.connect(gain(ac, this.impact, 0.64))
    this.send = gain(ac, this.verb)
    this.vault = gain(ac, this.flinchBed, 0)
    // Gentle low cut for the very deep impacts. Preserve the recorded body.
    const cut = ac.createBiquadFilter()
    cut.type = 'highpass'
    cut.frequency.value = 31
    cut.Q.value = 0.64
    const tone = ac.createBiquadFilter()
    tone.type = 'highshelf'
    tone.frequency.value = 5250
    tone.gain.value = -1.65
    this.fx.connect(cut).connect(tone).connect(this.impact)
  }

  async _load(ac, menuOnly = false) {
    const manifest = await this.manifest
    const selectSong = (buffer) => {
      this.song = buffer
      this._prepareLoop(buffer)
      if (this.music > 0) this._startScore(this.queuedWave || this.wave)
    }
    const decode = async (name) => {
      try {
        const buffer = await ac.decodeAudioData(await bytes(manifest[name]))
        this.samples[name] = buffer
        if (name === 'abyss') selectSong(buffer)
        if (name === 'ambience' || name === 'vault') {
          const loop = ac.createBufferSource()
          loop.loopStart = seamless(buffer)
          loop.buffer = buffer
          loop.loopEnd = buffer.duration
          loop.loop = true
          loop.connect(name === 'ambience' ? this.air : this.vault)
          loop.start(0, loop.loopStart)
        }
      } catch {
        // The event can still select another recorded take if one file fails.
      }
    }
    // Give the opening and an immediate fight a head start. Decode in the
    // browser's audio threads, yielding between short runs of byte conversion.
    const queue = new Set(menuOnly ? menuSounds : [...firstSounds, ...Object.keys(manifest)])
    // The second full-length recording is only needed if the main one fails.
    const fallback = queue.delete('music')
    const jobs = []
    let end = performance.now() + 2
    for (const name of queue) {
      if (!manifest[name]) continue
      // Starting a run during the fade must not duplicate the ambience loops.
      if (!this.decoding.has(name)) this.decoding.set(name, decode(name))
      jobs.push(this.decoding.get(name))
      if (performance.now() >= end || name === 'abyss') {
        await nextTask()
        end = performance.now() + 2
      }
    }
    if (menuOnly) {
      const opening = ['voices', 'bell', 'ambience'].map(key => this.decoding.get(key)).filter(Boolean)
      if (opening.length) await Promise.race(opening)
      return
    }
    this.verb.buffer = room(ac)
    await Promise.all(jobs)
    if (!this.song && fallback) await decode('music')
    if (!this.song && this.samples.music) selectSong(this.samples.music)
  }

  _prepareLoop(buffer) {
    // Both masters contain 57.600 s of music after the 20 ms encoder lead.
    // Abyss: 24 bars at 100 BPM. Original fallback: 36 bars at 150 BPM.
    this.grid = Math.abs(buffer.duration - 57.624) < 0.004
    if (!this.grid) return
    const frames = Math.floor(0.003 * buffer.sampleRate)
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const values = buffer.getChannelData(channel)
      const first = Math.floor(0.02 * buffer.sampleRate)
      const last = Math.floor(57.62 * buffer.sampleRate) - 1
      for (let i = 0; i < frames; i++) {
        values[first + i] *= i / frames
        values[last - i] *= i / frames
      }
    }
  }

  _startScore(wave) {
    this.queuedWave = wave
    if (this.player || !this.song) return
    const ac = this.context
    const at = ac.currentTime + 0.004
    this._stopIntro()
    this.tracks = []
    const heavy = this.song === this.samples.abyss
    const chest = ac.createBiquadFilter()
    chest.type = 'lowshelf'
    chest.frequency.value = 107
    chest.gain.value = heavy ? 1.65 : 0
    chest.connect(this.duck)
    // The groove must remain legible under a full volley and the inhale.
    // Keep the louder score on its own bus, behind the rockfall side-chain.
    this.battle = gain(ac, chest, heavy ? 1.31 : 1)
    const layer = (sample, amount, offset, entry = 0, end = sample.duration) => {
      const source = ac.createBufferSource()
      source.buffer = sample
      source.loop = true
      source.loopStart = entry
      source.loopEnd = end
      const volume = gain(ac, this.battle, amount)
      source.connect(volume)
      source.start(at, entry + offset)
      this.tracks.push(source)
      return { source, volume }
    }
    // Rotate the entry bar instead of resuming a muted song mid-phrase.
    const starts = heavy ? [0, 8, 16, 4, 12, 20, 2, 10, 18] : [0, 8, 18, 4, 22, 28, 12, 2, 30]
    const bar = starts[(wave - 1) % starts.length] || 0
    const secondsPerBar = heavy ? 2.4 : 1.6
    const riff = this.grid
      ? layer(this.song, 0.415, bar * secondsPerBar, 0.02, 57.62)
      : layer(this.song, 0.39, 0)
    this.player = riff.source
    this.riff = riff.volume
    this.battleStart = at
  }

  _stopScore() {
    if (!this.player) return
    const now = this.context.currentTime
    // Very short anti-click gate. No rhythm bleeds into the inter-wave silence.
    const old = this.battle
    slide(old.gain, 0, 0.007, now)
    for (const src of this.tracks) src.stop(now + 0.043)
    this.player = this.battle = this.riff = null
    this.tracks = []
  }

  _stopIntro() {
    if (!this.introSource) return
    const now = this.context.currentTime
    slide(this.introGain.gain, 0, 0.011, now)
    this.introSource.stop(now + 0.064)
    this.introSource = this.introGain = null
  }

  async menu(active) {
    const previous = this.menuSession
    if (!active) {
      if (!previous) return
      this.menuSession = null
      document.removeEventListener('visibilitychange', previous.visibility)
      previous.score?.stop()
      if (this.context) slide(this.impact.gain, 1, 0.022, this.context.currentTime)
      return
    }
    if (typeof document === 'undefined' || document.hidden || this.context?.startRendering) return
    if (previous) {
      // Retry resume synchronously within a click, tap or key event.
      if (!this.paused && this.context && this.context.state !== 'running')
        this.context.resume().catch(() => {})
      return
    }
    if (this.paused && this.context) this.reset()
    this.setMusic(0)
    this._stopIntro()
    const session = (this.menuSession = { visibility: () => this.pause(document.hidden) })
    document.addEventListener('visibilitychange', session.visibility)
    try {
      const ready = this.start()
      const ac = this.context
      if (!ac || ac.startRendering) return this.menu(false)
      // Silence the live chapel, including its continuous loops. Menu audio
      // has its own music control and shares only the limiter and master.
      slide(this.impact.gain, 0, 0.018, ac.currentTime)
      await ready
      if (this.menuSession === session)
        session.score = menuScore(ac, this.samples, this.decoding, this.mix, this.musicVolume)
    } catch {
      if (this.menuSession === session) this.menu(false)
    }
  }

  setVolume(value) {
    this.volume = unit(value)
    if (this.context && !this.paused) slide(this.output.gain, this.volume, 0.018, this.context.currentTime)
  }

  setMusicVolume(value) {
    this.musicVolume = unit(value)
    if (this.context) slide(this.intro.gain, this.musicVolume, 0.024, this.context.currentTime)
    const theme = this.menuSession?.score
    if (theme) slide(theme.level.gain, this.musicVolume, 0.024, this.context.currentTime)
  }

  setMusic(value) {
    if (value > 0 && this.menuSession) this.menu(false)
    const previous = this.music
    this.music = unit(value)
    const ac = this.context
    if (!ac || previous === this.music) return
    if (this.music > 0) {
      this._startScore(this.phase === 'rest' ? this.wave + 1 : this.wave)
    } else this._stopScore()
    const now = ac.currentTime
    slide(this.score.gain, this.music, previous === 0 || this.music === 0 ? 0.003 : 0.026, now)
  }

  // Give nearby danger priority over staged scares. All timers follow Web Audio
  // time, so the next beat or warning never accumulates while the game is paused.
  _fear(ac, hp, phase, wave, remaining) {
    const now = ac.currentTime
    this.criticalHealth = hp > 0 && phase !== 'dead' && hp <= (this.criticalHealth ? 42 : 35)
    if (this.criticalHealth && now >= this.nextPulse) {
      const danger = unit((36 - hp) / 32)
      this.play('pulse', 0, (0.52 + 0.64 * danger) * (phase === 'rest' ? 0.68 : 1))
      this.nextPulse = now + 1.09 - 0.37 * danger
    }
    if (phase !== 'fight' || remaining < 2 || now < this.nextScare || now < this.blockUntil) return
    const pool = this.criticalHealth ? ['growl', 'drag'] : ['drag', 'shriek', 'growl', 'whisper']
    const choices = pool.filter(
      (key) => this.samples[key] && this.lastScare !== key && now - (this.last[key] ?? -30) > spacing[key],
    )
    if (!choices.length) return
    const key = choices[Math.floor(Math.random() * choices.length)]
    this.lastScare = key
    const side = (random() > 0 ? 1 : -1) * (0.68 + random() * 0.2)
    this.play(key, side, key === 'shriek' ? 0.81 : 0.91, key !== 'shriek')
    this.nextScare = now + 10.5 + 2.1 * random() - Math.min(wave, 6) * 0.4
  }

  direct(phase, wave, remaining, time, tension, dt, hp = 100) {
    const ac = this.context
    if (!ac || this.paused) return
    const changed = phase !== this.phase || wave !== this.wave
    if (changed) {
      this.phase = phase
      this.wave = wave
      this.sceneTime = 0
      this.cues.clear()
      this.controlTick = 0

      this.waveSize = Math.max(1, remaining || 1)
      if (phase === 'fight') this.nextScare = ac.currentTime + 4.3 + random()
      if (phase !== 'quiet') this._stopIntro()
      if (phase !== 'fight' && this.music > 0) this.setMusic(0)
      if (phase === 'rest' || phase === 'dead') {
        delete this.last.breath
        const now = ac.currentTime
        const previous = this.world
        // Preserve the last hit, then tuck the scream into the room reflections.
        previous.gain.setTargetAtTime(0.05, now + 0.23, 0.113)
        this.world = gain(ac, this.fx)
      }
    }
    const now = ac.currentTime
    const elapsed = (this.sceneTime =
      phase === 'quiet' && Number.isFinite(time) ? time : this.sceneTime + Math.min(dt || 0, 0.1))
    const doOnce = (name, when, fn) => {
      if (elapsed >= when && !this.cues.has(name)) {
        this.cues.add(name)
        fn()
      }
    }
    const control = elapsed >= this.controlTick
    if (control) this.controlTick = elapsed + 0.05
    this._fear(ac, hp, phase, wave, remaining)

    if (phase === 'quiet') {
      const t = unit(tension)
      const black = t >= 0.9
      doOnce('first', 0.17, () => this.play('drip', -0.28, 0.8))
      doOnce('whisper', 1.18, () => this.play('whisper', -0.88, 0.56, true))
      doOnce('creep', 2.93, () => this.play('step', -0.67, 0.52, true))
      doOnce('answer', 5.17, () => this.play('chain', 0.76, 0.27, true))
      if (this.samples.voices && elapsed >= 0.49 && !black && !this.introSource) {
        const voice = (this.introSource = ac.createBufferSource())
        voice.buffer = this.samples.voices
        this.introGain = gain(ac, this.intro, 0)
        voice.connect(this.introGain)
        voice.start(0, Math.min(elapsed - 0.49, 5.8))
      }
      if (control) {
        const swell = unit((t - 0.043) / 0.85)
        // Briefly pull the room back at the end of the whisper, then leave
        // the centre clear for the first creature's voice above the rubble.
        const bed = elapsed < 3.11 ? 1 : elapsed < 3.58 ? 0.31 : elapsed < 4.95 ? 0.65 : 1
        if (this.introGain)
          slide(
            this.introGain.gain,
            black ? 0 : (0.062 + 0.31 * swell * swell) * bed,
            black ? 0.017 : 0.1,
            now,
          )
        slide(this.air.gain, black ? 0.16 : (0.68 + 1.42 * swell) * bed, black ? 0.019 : 0.17, now)
        slide(this.vault.gain, black ? 0 : (0.079 + 0.087 * swell) * bed, black ? 0.022 : 0.16, now)
      }
    } else if (phase === 'fight') {
      if (control) {
        slide(this.air.gain, 0.54, 0.18, now)
        slide(this.vault.gain, 0.042, 0.15, now)
        if (this.riff) {
          const pressure = unit(1 - remaining / this.waveSize)
          const waveRise = unit((wave - 1) / 6)
          slide(this.riff.gain, 0.385 + 0.047 * pressure + 0.045 * waveRise, 0.17, now)
        }
      }
    } else {
      const dead = phase === 'dead'
      if (control) {
        slide(this.air.gain, elapsed < 0.4 ? 0.1 : dead ? 0.55 : 1.5, 0.055, now)
        slide(this.vault.gain, elapsed < 0.98 ? 0 : dead ? 0.11 : 0.064, 0.135, now)
      }
      doOnce('breath', 0.52, () => this.play('exhale', -0.07, 0.82))
      doOnce('drop', 0.98, () => this.play('drip', 0.39, 0.97))
      doOnce('far', 1.96, () => this.play('water', -0.71, 0.52))
      if (!dead) {
        doOnce('scrape', 2.43, () => {
          const route = ['drag', 'whisper', 'shriek', 'growl']
          const sound = route
            .map((_, i) => route[(i + wave - 1) % route.length])
            .find((key) => key !== this.lastScare && now - (this.last[key] ?? -30) > spacing[key])
          if (sound) {
            this.lastScare = sound
            this.play(sound, wave % 2 ? -0.83 : 0.83, sound === 'shriek' ? 0.41 : 0.67, true)
          }
        })
        doOnce('feet', 4.24, () => this.play('step', 0.73, 0.52, true))
        doOnce('breathe', 5.26, () => this.play('breath', 0.26, 0.49, true))
      }
    }
  }

  orient(p) {
    if (!this.spatial.size) return
    const now = this.context.currentTime,
      cs = Math.cos(p.yaw),
      sn = Math.sin(p.yaw)
    // Only the azimuth and elevation change here. Distance is already factored into gain.
    for (const [node, e] of this.spatial) {
      const dx = e.x - p.x,
        dz = e.z - p.z,
        dy = (e.height ?? 1.7) * (e.type ? 0.74 : 1) - 1.67 - p.y,
        k = 1.55 / Math.max(0.4, Math.hypot(dx, dz, dy))
      node.positionX.setTargetAtTime((cs * dx - sn * dz) * k, now, 0.012)
      node.positionZ.setTargetAtTime((sn * dx + cs * dz) * k, now, 0.012)
      node.positionY.setTargetAtTime(dy * k, now, 0.012)
    }
  }

  refill() {
    this.play('refill', 0.48, 0.68 + this.music * 0.36)
  }

  play(name, pan = 0, level = 1, rear = false, emitter = null) {
    const ac = this.context
    if (!ac || this.paused || this.volume <= 0 || level <= 0 || name === 'win') return
    const now = ac.currentTime,
      critical = name === 'crit'
    if (name === 'flinch') {
      // The gasp is the listener's own breath. Keep it near the centre,
      // even if the threat came from behind or beyond a column.
      if ((this.phase === 'quiet' && this.sceneTime > 5.62) || now - (this.last.hurt ?? -2) < 0.44) return
      rear = false
      pan *= 0.14
    }
    if (critical) name = 'hit'
    if (!takes[name] || now - (this.last[name] ?? -10) < (spacing[name] ?? 0.056)) return
    const since = now - (this.last[name] ?? -10)
    this.last[name] = now
    // Fissures stay at the opening even when their owner immediately charges.
    const ambush = emitter?.ambush && this.phase === 'quiet'
    const lead = emitter?.lead && !emitter?.interrupted && this.phase === 'quiet'
    if (name === 'break' && emitter) {
      emitter = { x: emitter.x, z: emitter.z, height: 0.09 }
      if (since < 0.88) level *= 0.68
    }
    if (name === 'warning' || name === 'crash') {
      this.blockUntil = now + (name === 'warning' ? 2.4 : 0.94)
      if (emitter) emitter = { x: emitter.x, z: emitter.z, height: name === 'warning' ? 6 : 0.2 }
    }
    const creature = emitter?.type
    const sampleGroup =
      name === 'attack' && creature === 'warden'
        ? 'warden'
        : name === 'attack' && creature === 'crawler'
          ? 'crawler'
          : name
    const stereo = between(pan, -1, 1)
    let pos
    if (emitter && ac.createPanner) {
      pos = ac.createPanner()
      pos.panningModel = 'HRTF'
      pos.refDistance = 1.7
      pos.positionX.value = stereo * 1.55
      pos.positionZ.value = (rear ? 1 : -1) * 1.55 * Math.sqrt(1 - stereo ** 2)
      if (name === 'warning') pos.positionY.value = 1.4
      if (name === 'crash' || name === 'break') pos.positionY.value = -0.59
      this.spatial.set(pos, emitter)
    } else if (rear && ac.createPanner) {
      // Behind the head in listener space (+Z), with a slow lateral drift.
      pos = ac.createPanner()
      pos.panningModel = 'HRTF'
      pos.refDistance = 1.7
      pos.positionX.setValueAtTime(stereo * 1.4, now)
      pos.positionY.value = -0.12
      pos.positionZ.value = 1.2
      if (name === 'whisper') {
        pos.positionX.linearRampToValueAtTime(stereo * 0.25, now + 1.51)
        pos.positionX.linearRampToValueAtTime(-stereo * 1.08, now + 2.91)
      } else pos.positionX.linearRampToValueAtTime(stereo * 0.42, now + 1.3)
    } else {
      pos = ac.createStereoPanner()
      pos.pan.value = stereo
    }
    const body = name === 'hurt' || name === 'pulse' || name === 'exhale' || name === 'flinch'
    const gesture = name === 'refill'
    const post = gain(ac, body ? this.mix : gesture ? this.fx : this.world, between(level, 0, 2))
    pos.connect(post)
    const send = sends[name] ?? 0.35
    if (send > 0) post.connect(gain(ac, this.send, ambush ? 0.07 : send))
    let voices = 0
    const release = () => {
      this.spatial.delete(pos)
      pos.disconnect()
      post.disconnect()
    }
    const take = (group, delay = 0, level = 1, maxDuration = Infinity, vocal = false) => {
      const list = takes[group]
      let i = Math.floor(Math.random() * list.length)
      if (list.length > 1 && this.variant[group] === i) i = (i + 1) % list.length
      this.variant[group] = i
      let [key, trim, amount, speed = 1] = list[i]
      if (!this.samples[key]) {
        const fallback = list.find(([k]) => this.samples[k])
        if (!fallback) return
        ;[key, trim, amount, speed = 1] = fallback
      }
      const source = ac.createBufferSource()
      source.buffer = this.samples[key]
      // Tiny variations around the selected speed keep repeated takes distinct.
      const pitch =
        group === 'warden'
          ? 0.93
          : group === 'shoot'
            ? 0.963
            : group === 'break' && !lead
              ? 0.96 + random() * 0.1
              : group === 'rubble'
                ? 1 + random() * 0.12
                : speed
      const rate = (source.playbackRate.value = pitch + (group === 'bell' ? 0 : random() * 0.027))
      const duration = Math.min(source.buffer.duration - trim, maxDuration * rate)
      if (duration <= 0.001) return
      const start = now + delay,
        end = start + duration / rate
      // A warning can arrive midway through a long roar. Keep the fade
      // envelope intact and duck only the overlapping voice or bass layer.
      const gate = vocal ? gain(ac, pos, now < this.blockUntil ? 0.39 : 1) : null
      if (gate) {
        this.roars.add(gate)
        if (now < this.blockUntil) gate.gain.setTargetAtTime(1, this.blockUntil, 0.17)
      }
      const env = gain(ac, gate || pos, 0),
        amp = amount * level
      source.connect(env)
      env.gain.setValueAtTime(0, start)
      env.gain.linearRampToValueAtTime(amp, start + 0.0016)
      const fade = gesture
        ? Math.min(0.069, (end - start) * 0.39)
        : Number.isFinite(maxDuration) ? 0.135 : 0.035
      env.gain.setValueAtTime(amp, Math.max(start + 0.002, end - fade))
      env.gain.linearRampToValueAtTime(0, end)
      voices++
      this.active.add(source)
      if (gesture) this.gesture.add(source)
      source.onended = () => {
        this.active.delete(source)
        if (gesture) this.gesture.delete(source)
        if (gate) {
          this.roars.delete(gate)
          gate.disconnect()
        }
        if (--voices === 0) release()
      }
      source.start(start, trim, duration)
    }
    const introCut =
      ambush && (name === 'spawn' || name === 'break')
        ? 0.69
        : name === 'breath' && this.phase === 'quiet'
          ? 0.96
          : Infinity
    if (gesture) {
      // Near-field arc from the right edge towards the centre. Leave a small pocket of silence before
      // the tap. Both recorded attacks land at 365 ms including lookahead.
      pos.pan.setValueAtTime(stereo, now)
      pos.pan.linearRampToValueAtTime(0.25, now + 0.272)
      pos.pan.linearRampToValueAtTime(0.11, now + 0.357)
      take('refill', 0.079, 1, 0.248)
      take('grain', 0.127, 1, 0.208)
      const accent = since < 0.61 ? 0.85 : 1
      take('wood', 0.343, accent, 0.096)
      take('tick', 0.348, accent, 0.081)
      take('rebound', 0.382, 1, 0.078)
    } else if (name === 'scuff') {
      // Weight rolls onto the instep, then the toe trails through the water.
      // One slow envelope across all three layers keeps the stride continuous.
      const weight = between(level, 0, 2) * (0.7 + 0.6 * this.music)
      const length = 0.401 + 0.021 * random()
      post.gain.setValueAtTime(0, now)
      post.gain.linearRampToValueAtTime(weight, now + 0.044)
      post.gain.linearRampToValueAtTime(weight * 0.83, now + 0.168)
      post.gain.linearRampToValueAtTime(0, now + length)
      if (pos.pan) {
        pos.pan.setValueAtTime(stereo, now)
        pos.pan.linearRampToValueAtTime(stereo * 0.62, now + length)
      }
      take('scuff', 0, 1, length)
      take('sole', 0.01, 1, length - 0.01)
      take('skim', 0.061, 1, length - 0.061)
    } else take(sampleGroup, 0, 1, introCut)
    if (name === 'flinch' && this.samples.gasp) {
      const bed = this.flinchBed.gain
      slide(bed, 0.85, 0.019, now)
      bed.setTargetAtTime(1, now + 0.31, 0.124)
      // Leave the warning duck in control if it is already active.
      if (now >= this.blockUntil) {
        for (const gate of this.roars) {
          slide(gate.gain, 0.73, 0.022, now)
          gate.gain.setTargetAtTime(1, now + 0.29, 0.12)
        }
      }
    }
    if (name === 'spawn' && !ambush && (lead || now >= this.roarAfter)) {
      // At 3.55 s the flagstones split, then the peak of the inhaled roar
      // reaches the listener at 3.55 + 0.295 + (0.29 - 0.105) ≈ 4.03 s.
      if (lead) {
        take('firstRoar', 0.295, 1, 1.88, true)
        take('rumble', 0.37, 0.52, 1.69, true)
      } else {
        const giant = creature === 'warden',
          low = creature === 'crawler'
        const call = giant ? 'titan' : low ? 'screech' : this.nextMonk
        if (!giant && !low) this.nextMonk = call === 'howl' ? 'firstRoar' : 'howl'
        const amount = Math.min(1.6, 1 / Math.sqrt(Math.max(0.15, level)))
        take(
          call,
          giant ? 0.265 : low ? 0.125 : 0.19,
          amount * (call === 'firstRoar' ? 0.54 : 1),
          giant ? 2.37 : 1.58,
          true,
        )
        // A wave's first spawns can precede its bell within the same tick.
        // Let the bell own that downbeat instead of stacking identical tails.
        if (giant && this.phase === 'fight' && now >= this.subAfter && now >= this.blockUntil) {
          take('rumble', 0.35, 0.75 * amount, 2.9, true)
          this.subAfter = now + 6.4
        }
      }
      this.roarAfter = now + (creature === 'crawler' ? 1.04 : 1.31)
    }
    if (name === 'bell') {
      take('rumble', 0.105, 0.99, 3.99, true)
      this.subAfter = now + 5.2
    }
    if (name === 'break') {
      const delay = lead ? 0.24 : 0.085
      take('rubble', delay, lead ? 1.07 : 0.92, introCut - delay)
    }
    if (name === 'hurt') {
      take('bones', 0.018, 0.97, 0.46)
      take('stagger', 0.058, since < 0.79 ? 0.54 : 0.92, 0.86)
      this.blockUntil = Math.max(this.blockUntil, now + 0.93)
      // The room loses its top end on impact. Keep the player and the
      // heartbeat outside this filter so damage reads even under a dense riff.
      const cutoff = this.hearing.frequency,
        weight = this.impact.gain
      slide(cutoff, since < 0.8 ? 2400 : 1020, 0.009, now)
      cutoff.setTargetAtTime(19000, now + 0.12, 0.143)
      slide(weight, 0.73, 0.013, now)
      weight.setTargetAtTime(1, now + 0.16, 0.1)
    }
    if (name === 'warning' || name === 'crash') {
      const g = this.spaceForDanger.gain
      slide(g, name === 'warning' ? 0.68 : 0.78, 0.013, now)
      g.setTargetAtTime(1, now + (name === 'warning' ? 0.39 : 0.15), 0.11)
      for (const gate of this.roars) {
        slide(gate.gain, 0.31, 0.012, now)
        gate.gain.setTargetAtTime(1, now + (name === 'warning' ? 0.88 : 0.37), 0.17)
      }
    }
    if (name === 'step') take('water', 0.02, 0.32, 0.49)
    if (critical) take('fracture', 0.014, 0.86)
    if (!voices) release()
    if (name === 'shoot' || name === 'hurt') {
      const g = this.duck.gain
      g.cancelScheduledValues(now)
      g.setTargetAtTime(name === 'hurt' ? 0.61 : 0.74, now, 0.006)
      g.setTargetAtTime(1, now + 0.074, 0.083)
    }
  }

  pause(paused) {
    this.paused = !!paused
    clearTimeout(this.suspendTimer)
    const ac = this.context
    if (!ac) return
    slide(this.output.gain, paused ? 0 : this.volume, 0.014, ac.currentTime)
    if (!paused) {
      if (ac.state !== 'running') ac.resume().catch(() => {})
      return
    }
    // No delayed taps on resume. The master has faded before the cut.
    for (const source of this.gesture) source.stop(ac.currentTime + 0.068)
    this.suspendTimer = setTimeout(() => {
      if (this.paused && ac.state === 'running') ac.suspend().catch(() => {})
    }, 95)
  }
}
