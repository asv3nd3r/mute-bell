// Render at the display's refresh rate between two real, fixed-rate physics states.
// Keep the same visual object for the whole lifetime of a character, even when
// the list of enemies changes order or shrinks.
export const period = 1 / 90
const xyz = ['x', 'y', 'z']
const playerKeys = [
  ...xyz,
  'speed',
  'vx',
  'vz',
  'bodyX',
  'bodyZ',
  'pace',
  'dash',
  'run',
  'stunTime',
  'frightTime',
  'fear',
  'footAge',
  'groundedSpeed',
  'limp',
]
const enemyKeys = ['x', 'z', 'dir', 'spawn', 'motion', 'listen', 'rush', 'attack', 'dead', 'hurt', 'twitch']
const fallKeys = ['age']
const shotKeys = [...xyz, 'dist']
const dropKeys = ['x', 'z', 'age']
function save(map, object, fields) {
  let track = map.get(object)
  if (!track) {
    track = { prev: {}, view: {} }
    map.set(object, track)
  }
  for (const key of fields) track.prev[key] = object[key]
  return track
}
function blend(map, object, fields, u) {
  // New entities have no earlier pose. They begin at the point of creation.
  const { prev, view } = map.get(object) || save(map, object, fields)
  Object.assign(view, object)
  for (const key of fields) {
    const a = prev[key],
      b = object[key]
    if ((key === 'attack' || key === 'stunTime' || key === 'frightTime' || key === 'footAge') && a > b)
      continue
    if (key === 'spawn' && b - a > 0.25) continue
    if (key === 'dead' && b && !a) continue
    view[key] = a + (b - a) * u
  }
  return view
}
export class DisplayMotion {
  constructor() {
    this.tracks = new WeakMap()
    this.view = { enemies: [], shots: [], drops: [] }
  }
  remember(game) {
    save(this.tracks, game.p, playerKeys)
    if (game.collapse) save(this.tracks, game.collapse, fallKeys)
    for (const e of game.enemies) save(this.tracks, e, enemyKeys)
    for (const d of game.drops) save(this.tracks, d, dropKeys)
    for (const a of game.shots) save(this.tracks, a, shotKeys)
  }
  sample(game, remainder) {
    const u = Math.min(1, Math.max(0, remainder / period)),
      view = this.view
    view.t = Math.max(0, game.t - period + remainder)
    view.phase = game.phase
    view.collapse = game.collapse && blend(this.tracks, game.collapse, fallKeys, u)
    view.tension = game.tension
    view.p = blend(this.tracks, game.p, playerKeys, u)
    for (const [list, keys] of [
      ['enemies', enemyKeys],
      ['shots', shotKeys],
      ['drops', dropKeys],
    ]) {
      const current = game[list]
      view[list].length = current.length
      for (let i = 0; i < current.length; i++) view[list][i] = blend(this.tracks, current[i], keys, u)
    }
    return view
  }
}
