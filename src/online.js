import { lang, onLanguage, tr } from './i18n.js'
import { nickname, periods, unbaseRanking } from './ranking.js'
import { numeral } from './world.js'

const $ = (id) => document.getElementById(id)
const fmt = (n) => n.toLocaleString(lang())
const positive = (value) => Number.isSafeInteger(value) && value > 0

// Offline copies and other games on the same GitHub Pages origin stay local.
export function onlineBoard({
  project,
  key,
  enabled = location.origin === 'https://asv3nd3r.github.io' && /^\/mute-bell(?:\/|$)/.test(location.pathname),
} = {}) {
  const api = unbaseRanking({ project, key, enabled })
  if (!api.enabled) return { start() {}, finish() {}, show() {}, close() {} }

  // Only static markup is inserted here. Server-provided values are always plain text.
  $('leaderTitle').insertAdjacentHTML('afterend', `
    <div id="scoreScope" role="group">
      <button id="worldView" type="button"></button>
      <button id="deviceView" type="button"></button>
    </div>`)
  $('period').insertAdjacentHTML('afterend', `
    <div id="worldBoard">
      <div id="rankLine">
        <span id="rankStatus" role="status"></span>
        <button type="button" id="refreshBoard">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11a9 9 0 1 0-2 7M21 4v7h-7"/>
          </svg>
        </button>
      </div>
      <div id="rankScroll">
        <table id="worldScores" hidden>
          <thead><tr><th scope="col">№</th><th scope="col"></th><th scope="col"></th><th scope="col"></th><th scope="col"></th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
    </div>`)
  $('best').insertAdjacentHTML('afterend', `
    <div id="postRun" hidden>
      <form id="scoreForm" novalidate autocomplete="off">
        <input type="text" id="nick" maxlength="20" autocomplete="off" spellcheck="false"
               autocapitalize="off" autocorrect="off" enterkeyhint="send" aria-describedby="postHint">
        <button id="sendScore" type="submit"></button>
      </form>
      <button id="receipt" type="button" hidden></button>
      <p id="postHint" role="status"></p>
    </div>`)

  const field = $('nick'), send = $('sendScore'), form = $('scoreForm'), receipt = $('receipt')
  const scores = $('worldScores'), status = $('rankStatus'), refresh = $('refreshBoard')
  let current, submittedRank, message = '', period = 'all', open = false, global = true, serial = 0

  function postMessage() {
    const messages = {
      public: tr('Ник и результат увидят другие игроки.', 'Your name and score will be public.'),
      empty: tr('Для мирового рейтинга нужно набрать 25 очков.', 'Score 25 points to join the global leaderboard.'),
      offline: tr('Нет связи с рейтингом. Забег сохранён локально.', 'Leaderboard unavailable. Your score was saved locally.'),
      invalid: tr("От 1 до 20 символов. Буквы, цифры, пробел и _ . - '", "Use 1–20 letters, digits, spaces or _ . - '"),
      sending: tr('Отправляем результат…', 'Posting score…'),
      network: tr('Не удалось подтвердить отправку. Повторите попытку.', 'Could not confirm your score. Please try again.'),
      rate_limited: tr('Слишком много запросов. Попробуйте чуть позже.', 'Too many requests. Try again shortly.'),
      run_used: tr('Результат уже отправлен. Проверьте рейтинг.', 'Score already posted. Check the leaderboard.'),
      run_expired: tr('Время отправки истекло. Забег сохранён локально.', 'Submission window closed. Your score was saved locally.'),
      rejected: tr('Рейтинг не принял этот результат. Забег сохранён локально.', 'Score not accepted. Your run was saved locally.'),
      accepted: tr('Результат отправлен', 'Score posted'),
    }
    $('postHint').textContent = messages[message] || ''
    receipt.textContent = positive(submittedRank)
      ? tr('Место за всё время', 'All-time rank') + '  ·  #' + fmt(submittedRank)
      : tr('Открыть рейтинг', 'View leaderboard')
  }

  function postState(next) {
    message = next
    form.hidden = !['public', 'invalid', 'sending', 'network', 'rate_limited'].includes(next)
    receipt.hidden = next !== 'accepted'
    send.disabled = field.disabled = next === 'sending'
    field.setAttribute('aria-invalid', String(next === 'invalid'))
    postMessage()
  }

  function start() {
    current = api.start()
    $('postRun').hidden = true
    submittedRank = undefined
  }

  function finish(state) {
    const attempt = current
    if (!attempt || !state.ended) return
    if (state.score < 25) {
      $('postRun').hidden = false
      postState('empty')
      return
    }
    if (!attempt.finish(state)) return
    $('postRun').hidden = false
    field.value = api.name
    postState('public')
    attempt.ticket.then(({ token }) => {
      if (current === attempt && !token) postState('offline')
    })
  }

  // Enter submits this form instead of triggering the game's restart shortcut.
  form.onkeydown = (event) => {
    event.stopPropagation()
    if (event.key === 'Escape' && !event.isComposing) event.target.blur()
  }
  field.oninput = () => postState('public')
  form.onsubmit = async (event) => {
    event.preventDefault()
    const attempt = current
    if (!attempt || $('over').hidden || form.hidden || send.disabled) return
    const name = nickname(field.value)
    if (!name) {
      postState('invalid')
      field.focus()
      return
    }
    postState('sending')
    const result = await attempt.submit(name)
    if (attempt !== current || message === 'offline') return
    if (result.accepted) {
      submittedRank = result.rank?.all
      postState('accepted')
      global = true
      if (open) present()
      return
    }
    if (result.error === 'bad_name') {
      postState('invalid')
      if (!$('over').hidden) field.focus()
    } else {
      postState(['network', 'rate_limited', 'run_used', 'run_expired'].includes(result.error) ? result.error : 'rejected')
    }
  }
  receipt.onclick = () => {
    global = true
    if (period !== 'all') {
      // Update the same period selector and the underlying local results as well.
      $('period').querySelector('[data-range="all"]').click()
    }
    $('over').querySelector('[data-panel="leaders"]').click()
  }

  function addRow(entry, extra = false) {
    const values = entry?.values
    if (!positive(entry?.rank) || !positive(values?.score)) return
    const row = scores.tBodies[0].insertRow()
    if (entry.me) row.classList.add('mine')
    if (extra) row.classList.add('outside')
    const cell = (text) => { row.insertCell().textContent = text }
    cell(fmt(entry.rank))
    const player = row.insertCell(), name = document.createElement('bdi')
    name.textContent = nickname(entry.name) || tr('Игрок', 'Player')
    name.title = name.textContent
    player.append(name)
    if (entry.me) {
      const you = document.createElement('small')
      you.textContent = tr('Вы', 'You')
      player.append(you)
    }
    cell(positive(values.wave) ? numeral(values.wave) : '—')
    cell(Number.isSafeInteger(values.kills) ? fmt(values.kills) : '—')
    cell(fmt(values.score))
  }

  async function load() {
    const ticket = ++serial
    status.textContent = tr('Загружаем результаты…', 'Loading scores…')
    scores.hidden = true
    refresh.disabled = true
    scores.setAttribute('aria-busy', 'true')
    const { rows, mine, partial, error } = await api.list(period)
    if (!open || !global || ticket !== serial) return
    scores.removeAttribute('aria-busy')
    refresh.disabled = false
    if (error) {
      status.textContent = tr('Рейтинг недоступен. Попробуйте обновить.', 'Leaderboard unavailable. Try refreshing.')
      return
    }
    scores.tBodies[0].replaceChildren()
    for (const entry of rows) addRow(entry)
    if (mine && !rows.includes(mine)) addRow(mine, true)
    scores.hidden = scores.tBodies[0].rows.length === 0
    $('rankScroll').scrollTop = 0
    status.textContent = partial
      ? tr('Не удалось загрузить ваше место.', 'Could not load your rank.')
      : positive(mine?.rank)
        ? tr('Ваше место', 'Your rank') + '  ·  #' + fmt(mine.rank)
        : scores.hidden
          ? tr('Пока нет результатов', 'No scores yet')
          : tr('Лучший результат каждого игрока', 'Best score per player')
    if (period !== 'all') status.textContent += '  ·  UTC'
  }
  function present() {
    $('worldView').setAttribute('aria-pressed', String(global))
    $('deviceView').setAttribute('aria-pressed', String(!global))
    $('place').hidden = $('results').hidden = global
    $('worldBoard').hidden = !global
    if (global && open) load()
    else serial++
  }
  function show(range) {
    if ($('leaders').hidden) return
    if (!open) $('leaders').scrollTop = 0
    open = true
    period = periods.includes(range) ? range : 'all'
    present()
  }
  function close() {
    open = false
    serial++
  }
  $('worldView').onclick = () => {
    if (!global) { global = true; present() }
  }
  $('deviceView').onclick = () => {
    if (global) { global = false; present() }
  }
  refresh.onclick = load

  function translate() {
    const headers = ['№', tr('Игрок', 'Player'), tr('Волна', 'Wave'), tr('Убито', 'Kills'), tr('Очки', 'Score')]
    Array.from(scores.tHead.rows[0].cells).forEach((cell, i) => { cell.textContent = headers[i] })
    $('scoreScope').setAttribute('aria-label', tr('Таблица рекордов', 'Leaderboard'))
    $('worldView').textContent = tr('Мировые', 'Global')
    $('deviceView').textContent = tr('Личные', 'Personal')
    refresh.title = tr('Обновить рейтинг', 'Refresh leaderboard')
    refresh.setAttribute('aria-label', refresh.title)
    field.placeholder = tr('Ваш ник', 'Nickname')
    field.setAttribute('aria-label', field.placeholder)
    send.textContent = tr('В рейтинг', 'Post score')
    postMessage()
    if (open) present()
  }
  onLanguage(translate)
  translate()
  return { start, finish, show, close }
}
