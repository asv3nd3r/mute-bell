import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { nickname, periods, ranking, unbaseRanking } from '../src/ranking.js'

function memory() {
  const values = new Map()
  return { getItem: (k) => values.get(k) ?? null, setItem: (k, v) => values.set(k, v) }
}
const game = (score, extra = {}) => ({
  p: {},
  ended: true,
  t: 17.1,
  wave: 1,
  kills: Math.floor(score / 100),
  score,
  ...extra,
})
const day = (year, month, date, hour = 12) => new Date(year, month - 1, date, hour).getTime()
let instant = day(2026, 12, 27)
const now = () => instant

// Neither the game nor the disabled client may use a real transport.
let attempts = 0
const fetchBefore = globalThis.fetch
globalThis.fetch = () => {
  attempts++
  throw Error('Network forbidden during tests')
}
try {
  assert.deepEqual(periods, ['daily', 'weekly', 'all'])
  const storage = memory()
  storage.setItem('bell.score', '2100')
  const board = ranking({ storage, now })
  assert.equal(board.record, 2100)
  assert.deepEqual(board.list(), [])
  assert.equal(board.finish(game(100, { ended: false })), null)
  for (const bad of [
    { score: -1 },
    { score: NaN },
    { wave: 0 },
    { kills: 1.4 },
    { t: -1 },
    { t: Infinity },
    { score: '1000' },
  ]) {
    assert.equal(board.finish(game(100, bad)), null)
  }
  const state = game(0)
  const zero = board.finish(state)
  assert.equal(zero.seconds, 18)
  assert.equal(zero.at, instant)
  assert.equal(board.finish(state).id, zero.id)
  assert.equal(board.list().length, 1)
  Object.assign(state, game(2700, { wave: 4 }))
  assert.notEqual(board.finish(state).id, zero.id)
  assert.equal(board.record, 2700)
  assert.equal(storage.getItem('bell.score'), '2700')
  assert.equal(ranking({ storage, now }).record, 2700)

  // Monday crosses both month and year boundaries in this week.
  instant = day(2026, 12, 28, 0)
  assert.equal(board.list('weekly').length, 0)
  const monday = board.finish(game(800, { wave: 3 }))
  instant = day(2027, 1, 3, 23)
  board.finish(game(800, { wave: 2 }))
  assert.deepEqual(
    board.list('weekly').map((r) => r.wave),
    [3, 2],
  )
  assert.equal(board.list('weekly')[0].id, monday.id)
  assert.equal(board.list('daily').length, 1)
  instant = day(2027, 1, 4, 0)
  assert.deepEqual(board.list('weekly'), [])
  assert.deepEqual(board.list('unrecognised'), [])
  assert.equal(board.list().length, 4)
  board.list()[0].score = 9999
  assert.equal(board.list()[0].score, 2700)

  // Pruning all-time results must never discard a daily or weekly leader.
  for (let i = 1; i <= 35; i++) board.finish(game(10000 + i * 100))
  instant = day(2027, 1, 11)
  for (let i = 1; i <= 15; i++) board.finish(game(2000 + i * 100))
  instant = day(2027, 1, 12)
  for (let i = 1; i <= 12; i++) board.finish(game(100 * i))
  const fresh = ranking({ storage, now })
  for (const [i, period] of periods.entries()) {
    const rows = fresh.list(period)
    assert.equal(rows.length, 10)
    assert.equal(rows[0].score, [1200, 3500, 13500][i])
    assert.deepEqual(
      rows.map((r) => r.rank),
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    )
    assert.ok(rows.every((r, i) => !i || r.score <= rows[i - 1].score))
  }
  assert.equal(JSON.parse(storage.getItem('bell.runs.v1')).length, 30)
  // Two open tabs can both contribute without overwriting the earlier save.
  board.finish(game(4200))
  fresh.finish(game(4300))
  assert.deepEqual(
    board
      .list('daily')
      .slice(0, 2)
      .map((r) => r.score),
    [4300, 4200],
  )

  const broken = memory()
  broken.setItem('bell.score', '"invalid"')
  broken.setItem('bell.runs.v1', '{broken')
  const recovered = ranking({ storage: broken, now })
  assert.equal(recovered.record, 0)
  const saved = recovered.finish(game(150))
  broken.setItem(
    'bell.runs.v1',
    JSON.stringify([saved, saved, null, { id: 'evil', score: 999 }, { ...saved, id: 'weird', kills: -4 }]),
  )
  const clean = ranking({ storage: broken, now })
  assert.equal(clean.list().length, 1)
  assert.equal(clean.record, 150)
  const denied = () => {
    throw Error('denied')
  }
  for (const disabled of [
    null,
    { getItem: denied, setItem: denied },
    { getItem: () => null, setItem: denied },
  ]) {
    const temp = ranking({ storage: disabled, now })
    temp.finish(game(500))
    temp.finish(game(850))
    assert.equal(temp.persistent, false)
    assert.equal(temp.record, 850)
    assert.equal(temp.list().length, 2)
  }

  const schema = JSON.parse(readFileSync(new URL('../leaderboard.json', import.meta.url), 'utf8'))
  assert.deepEqual(
    schema.boards.map((b) => b.slug),
    periods,
  )
  for (const b of schema.boards) {
    assert.equal(b.keep, 'best')
    assert.equal(b.period, b.slug)
    assert.deepEqual(b.sort, [
      ['score', 'desc'],
      ['wave', 'desc'],
    ])
  }
  assert.equal(nickname('  Монах    7 '), 'Монах 7')
  for (const s of [null, '', '<script>', 'a/b', 'x'.repeat(21)]) assert.equal(nickname(s), '')

  // Deliberately synthetic configuration. Every response stays in this process.
  const project = 'unbase_local_mock'
  const key = [project, 'pk', 'sample'].join('.')
  for (const options of [
    {},
    { project, key },
    { enabled: true, project, key: 'wrong' },
    { enabled: true, project, key: key.replace('.pk.', '.sk.') },
  ]) {
    const offline = unbaseRanking({ ...options, storage })
    assert.equal(offline.enabled, false)
    assert.equal((await offline.start().ticket).error, 'disabled')
    assert.equal((await offline.list()).error, 'disabled')
  }
  const messages = []
  const request = async (url, options) => {
    const route = new URL(url)
    const body = options.body ? JSON.parse(options.body) : null
    messages.push({ route, options, body })
    const reply = (data) => ({ ok: true, json: async () => data })
    if (route.pathname.endsWith('/start')) return reply({ token: 'mock-' + messages.length })
    if (route.pathname.endsWith('/submit')) return reply({ accepted: true, rank: { weekly: 13 } })
    if (route.pathname.endsWith('/around')) return reply({ rows: [{ me: true, rank: 13 }] })
    return reply({ periodKey: '2027-W02', rows: Array.from({ length: 10 }, (_, i) => ({ rank: i + 1 })) })
  }
  const config = { enabled: true, project, key, storage, request }
  const remote = unbaseRanking(config)
  assert.equal(remote.enabled, true)
  assert.equal(messages.length, 0)
  assert.equal((await remote.list('bad')).error, 'invalid_period')
  const first = remote.start(),
    second = remote.start()
  assert.equal(first.finish(game(0)), false)
  assert.equal(first.finish(game(25, { ended: false })), false)
  assert.equal(first.finish(game(25, { kills: 0 })), true)
  assert.equal((await second.submit('user')).error, 'no_run')
  const ending = game(1800, { wave: 3, kills: 14 })
  assert.equal(second.finish(ending), true)
  ending.score = 5000
  assert.equal(second.finish(ending), false)
  assert.equal((await second.submit('<x>')).error, 'bad_name')
  const [receipt, duplicate] = await Promise.all([second.submit('Монах'), second.submit('Монах')])
  assert.equal(receipt.rank.weekly, 13)
  assert.equal(duplicate.error, 'no_run')
  assert.deepEqual(messages[2].body, {
    token: 'mock-2',
    name: 'Монах',
    values: { score: 1800, wave: 3, kills: 14, seconds: 18 },
  })
  assert.deepEqual(Object.keys(messages[2].body.values).sort(), schema.fields.map((f) => f.name).sort())
  const returning = unbaseRanking(config)
  assert.equal(returning.name, 'Монах')
  const result = await returning.list('weekly')
  assert.equal(result.mine.rank, 13)
  assert.equal(result.rows.length, 10)
  assert.equal(messages.at(-1).route.searchParams.get('device'), messages[0].body.device)
  assert.equal(messages.at(-1).route.searchParams.get('period'), '2027-W02')
  for (const { route, options } of messages) {
    assert.equal(route.origin, 'https://api.unbase.dev')
    assert.ok(route.pathname.startsWith('/v1/projects/' + project + '/leaderboards/'))
    assert.equal(options.headers.apikey, key)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.redirect, 'error')
  }
  const failed = unbaseRanking({
    ...config,
    request: async () => {
      throw Error('offline')
    },
  })
  assert.equal((await failed.start().ticket).error, 'network')
  assert.equal((await failed.list()).error, 'network')
  assert.equal(attempts, 0)
  console.log(
    'Проверены локальные рекорды, три периода, хранение и изолированный клиент. Сетевых запросов не было.',
  )
} finally {
  globalThis.fetch = fetchBefore
}
