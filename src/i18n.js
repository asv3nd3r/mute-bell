// Static labels carry their translation in the HTML. Retain the actual
// text node so an update never replaces a control, its value or its focus.
const preference = 'bell.language'
const supported = (value) => value === 'ru' || value === 'en'
function initial() {
  const requested = new URL(location.href).searchParams.get('lang')?.toLowerCase()
  if (supported(requested)) return requested
  try {
    const saved = localStorage.getItem(preference)
    if (supported(saved)) return saved
  } catch {}
  return /^ru(?:-|$)/i.test(navigator.language) ? 'ru' : 'en'
}
let current = initial()
export function lang() {
  return current
}
export function tr(ru, en) {
  return current === 'ru' ? ru : en
}
const listeners = new Set()
export function onLanguage(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

const labels = []
for (const node of document.querySelectorAll('[data-en]')) {
  const text = node.firstChild
  const ru = text.data
  labels.push(() => { text.data = tr(ru, node.dataset.en) })
}
for (const attr of ['aria-label', 'title']) {
  const english = 'data-en-' + attr
  for (const node of document.querySelectorAll('[' + english + ']')) {
    const ru = node.getAttribute(attr)
    labels.push(() => node.setAttribute(attr, tr(ru, node.getAttribute(english))))
  }
}
const buttons = document.querySelectorAll('[data-language]')
function apply() {
  document.documentElement.lang = current
  for (const update of labels) update()
  for (const button of buttons)
    button.setAttribute('aria-pressed', String(button.dataset.language === current))
  for (const fn of listeners) fn(current)
}
function choose(value) {
  if (!supported(value)) return
  try { localStorage.setItem(preference, value) } catch {}
  const url = new URL(location.href)
  url.searchParams.set('lang', value)
  try { history.replaceState(history.state, '', url) } catch {}
  if (value !== current) {
    current = value
    apply()
  }
}
for (const button of buttons) button.onclick = () => choose(button.dataset.language)
apply()
