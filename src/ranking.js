// Local results and the optional remote client have independent lifecycles.
// No remote identity is created when the game uses only ranking().
export const periods = Object.freeze(['daily', 'weekly', 'all'])
const table = 'bell.runs.v1'
const oldRecord = 'bell.score'
const integer = (n, min = 0) => Number.isSafeInteger(n) && n >= min
const validStats = (r) => integer(r?.score) && integer(r.wave, 1) && integer(r.kills) && integer(r.seconds, 1)
const compare = (a, b) => b.score - a.score || b.wave - a.wave || a.at - b.at

function deviceStorage() {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}

function snapshot(state) {
  if (state?.ended !== true || !Number.isFinite(state.t) || state.t <= 0) return null
  const { score, wave, kills } = state
  const result = { score, wave, kills, seconds: Math.ceil(state.t) }
  return validStats(result) ? result : null
}

function midnight(period, at) {
  if (period === 'all') return 0
  const d = new Date(at)
  d.setHours(0, 0, 0, 0)
  // Monday in the device's calendar, including weeks with a clock change.
  if (period === 'weekly') d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d.getTime()
}

function leaders(rows, period, at) {
  const since = midnight(period, at)
  return rows.filter((r) => r.at >= since && r.at <= at).slice(0, 10)
}

// A result outside all three top tens cannot qualify later in the same
// calendar periods. Keep their union, at most 30 entries per browser.
function compact(rows, at) {
  rows.sort(compare)
  const kept = new Set(periods.flatMap((period) => leaders(rows, period, at)))
  return rows.filter((r) => kept.has(r))
}

function decode(raw) {
  if (typeof raw !== 'string' || raw.length > 65536) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function ranking({ storage = deviceStorage(), now = Date.now } = {}) {
  let rows = []
  let record = 0
  let persistent = !!storage
  const completed = new WeakMap()
  let sequence = 0

  function refresh(at) {
    if (!persistent) return
    try {
      const previous = decode(storage.getItem(oldRecord))
      if (integer(previous)) record = Math.max(record, previous)
      const saved = decode(storage.getItem(table))
      if (!Array.isArray(saved)) return
      const ids = new Set(rows.map((r) => r.id))
      for (const r of saved) {
        if (!validStats(r) || !integer(r.at, 1) || r.at > at) continue
        if (typeof r.id !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(r.id) || ids.has(r.id)) continue
        ids.add(r.id)
        rows.push({ id: r.id, at: r.at, score: r.score, wave: r.wave, kills: r.kills, seconds: r.seconds })
        record = Math.max(record, r.score)
      }
      rows = compact(rows, at)
    } catch {
      persistent = false
    }
  }

  refresh(now())
  return {
    get record() {
      return record
    },
    get persistent() {
      return persistent
    },
    finish(state) {
      const values = snapshot(state)
      if (!values) return null
      // Arena reuses its instance, but a reset creates a fresh player object.
      const player = state.p && typeof state.p === 'object' ? state.p : null
      if (player && completed.has(player)) return completed.get(player)
      const at = now()
      refresh(at)
      const id = [at.toString(36), (++sequence).toString(36), Math.random().toString(36).slice(2, 12)].join('-')
      const row = Object.freeze({ id, at, ...values })
      if (player) completed.set(player, row)
      record = Math.max(record, row.score)
      rows = compact([...rows, row], at)
      if (persistent) {
        try {
          storage.setItem(table, JSON.stringify(rows))
          storage.setItem(oldRecord, JSON.stringify(record))
        } catch {
          // A blocked write or quota error must not lose the current game.
          persistent = false
        }
      }
      return row
    },
    list(period = 'all') {
      if (!periods.includes(period)) return []
      const at = now()
      refresh(at)
      return leaders(rows, period, at).map((r, index) => ({ ...r, rank: index + 1 }))
    },
  }
}

export function nickname(input) {
  if (typeof input !== 'string') return ''
  const name = input.normalize('NFC').trim().replace(/ +/g, ' ')
  return /^[\p{L}\p{N} _.'-]{1,20}$/u.test(name) ? name : ''
}

export function unbaseRanking({
  enabled = false,
  project = '',
  key = '',
  storage = deviceStorage(),
  request,
} = {}) {
  const configured =
    enabled === true &&
    typeof project === 'string' &&
    /^unbase_[a-zA-Z0-9_-]+$/.test(project) &&
    typeof key === 'string' &&
    key.startsWith(project + '.pk.') &&
    /^[a-zA-Z0-9_-]+$/.test(key.slice(project.length + 4))
  const scope = 'bell.unbase.' + (configured ? project : '') + '.'
  function get(field) {
    try {
      return (configured && storage?.getItem(scope + field)) || ''
    } catch {
      return ''
    }
  }
  function set(field, value) {
    try {
      storage?.setItem(scope + field, value)
    } catch {}
  }
  let device = get('device')
  let name = nickname(get('name'))
  function identity() {
    if (!configured) return false
    if (/^[a-zA-Z0-9_-]{8,64}$/.test(device)) return true
    try {
      const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16))
      device = Array.from(bytes, (n) => n.toString(16).padStart(2, '0')).join('')
      set('device', device)
      return true
    } catch {
      return false
    }
  }

  async function call(path, data) {
    if (!configured) return { error: 'disabled' }
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 6500)
    try {
      const url = 'https://api.unbase.dev/v1/projects/' + project + '/leaderboards/' + path
      const headers = { apikey: key }
      if (data) headers['Content-Type'] = 'application/json'
      const send = request ?? globalThis.fetch
      const response = await send(url, {
        method: data ? 'POST' : 'GET',
        body: JSON.stringify(data),
        headers,
        signal: controller.signal,
        redirect: 'error',
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      })
      const value = await response.json()
      return response.ok && value ? value : { error: value?.error?.code || 'network' }
    } catch {
      return { error: 'network' }
    } finally {
      clearTimeout(timer)
    }
  }

  function start() {
    const ticket = identity()
      ? call('runs/start', { device })
      : Promise.resolve({ error: configured ? 'identity' : 'disabled' })
    let result,
      busy = false
    return {
      ticket,
      finish(state) {
        if (!configured || result) return false
        const values = snapshot(state)
        if (!values?.score) return false
        result = values
        return true
      },
      async submit(input) {
        if (!configured) return { error: 'disabled' }
        const chosen = nickname(input)
        if (!chosen) return { error: 'bad_name' }
        if (!result || busy) return { error: 'no_run' }
        busy = true
        const { token, error } = await ticket
        if (!token) return { error: error || 'network' }
        const receipt = await call('runs/submit', { token, name: chosen, values: result })
        if (receipt.accepted) {
          name = chosen
          set('name', name)
        } else if (['network', 'bad_name', 'rate_limited'].includes(receipt.error)) busy = false
        return receipt
      },
    }
  }

  async function list(period = 'all') {
    if (!periods.includes(period)) return { error: 'invalid_period' }
    if (!identity()) return { error: configured ? 'identity' : 'disabled' }
    const route = 'boards/' + period + '/'
    const top = await call(route + 'top?limit=10&device=' + device)
    if (!Array.isArray(top.rows)) return { error: top.error || 'network' }
    const rows = top.rows.slice(0, 10)
    const mine = rows.find((r) => r?.me)
    if (mine || rows.length < 10) return { rows, mine }
    if (!top.periodKey) return { rows, partial: true }
    const around = await call(
      route + 'around?span=1&device=' + device + '&period=' + encodeURIComponent(top.periodKey),
    )
    if (!Array.isArray(around.rows)) return { rows, partial: true }
    return { rows, mine: around.rows.find((r) => r?.me) }
  }
  return {
    enabled: configured,
    start,
    list,
    get name() {
      return name
    },
  }
}
