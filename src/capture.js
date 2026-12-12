import { tr } from './i18n.js'

const limit = 60_000

// avc3 carries updated picture parameters when adaptive resolution changes.
// A fixed avc1 header produced corrupt frames after the first resize.
function recorder(stream, pixels) {
  const options = {
    videoBitsPerSecond: Math.round(Math.min(14e6, Math.max(4e6, pixels * 5))),
    audioBitsPerSecond: 192000,
  }
  for (const mimeType of [
    'video/mp4;codecs=avc3,mp4a.40.2',
    'video/webm;codecs=vp8,opus',
    'video/mp4',
    'video/webm',
  ]) {
    if (MediaRecorder.isTypeSupported && !MediaRecorder.isTypeSupported(mimeType)) continue
    try {
      return new MediaRecorder(stream, { ...options, mimeType })
    } catch {
      // A supported container may lack an encoder for this particular stream.
    }
  }
  return new MediaRecorder(stream, options)
}

function indicator() {
  const badge = document.createElement('div')
  badge.setAttribute('role', 'timer')
  badge.style.cssText = `
    position:fixed; left:50%; bottom:max(1.25vh,env(safe-area-inset-bottom,0px));
    transform:translateX(-50%); z-index:10; pointer-events:none;
    display:flex; align-items:center; gap:9px; color:#dec29c;
    font:600 11px/1.2 system-ui,sans-serif; letter-spacing:.12em;
    font-variant-numeric:tabular-nums; text-shadow:0 1px 3px #000,0 0 8px #000;
  `
  const gem = document.createElement('i')
  gem.style.cssText = `
    width:6px; height:6px; transform:rotate(45deg); background:#f94e30;
    box-shadow:0 0 0 1px #370806,0 0 7px #cb2719;
  `
  const timer = document.createElement('span')
  badge.append(gem, tr('ЗАПИСЬ', 'REC'), timer)
  document.body.append(badge)
  const start = performance.now()
  function update() {
    const seconds = Math.floor((performance.now() - start) / 1000)
    timer.textContent = '00:' + String(Math.min(seconds, 59)).padStart(2, '0')
  }
  update()
  const interval = setInterval(update, 1000)
  return () => {
    clearInterval(interval)
    badge.remove()
  }
}

function download(chunks, mime) {
  const type = (chunks[0]?.type || mime).split(';')[0].toLowerCase()
  if (!chunks.length || !['video/mp4', 'video/webm'].includes(type)) throw Error('No recording')
  const link = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-')
  link.download = 'mute-bell-' + stamp + '.' + type.slice(6)
  const url = URL.createObjectURL(new Blob(chunks, { type }))
  try {
    link.hidden = true
    link.href = url
    document.body.append(link)
    link.click()
  } finally {
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 30_000)
  }
}

// Idle sessions have no audio nodes, frame listeners, timers or DOM elements.
export function createCapture(canvas, audio, notify) {
  let current = null

  function stop() {
    const session = current
    if (!session || session.stopping) return
    session.stopping = true
    try {
      if (session.writer.state !== 'inactive') session.writer.stop()
    } catch {
      session.fail()
    }
  }

  function toggle() {
    if (current) return stop()
    const output = audio.output
    if (!canvas.captureStream || !globalThis.MediaRecorder || !output?.context?.createMediaStreamDestination) {
      notify(tr('Запись недоступна в этом браузере', 'Recording unavailable in this browser'))
      return
    }
    const session = (current = {})
    const chunks = []
    let stream, tap, timeout, hide
    function finish(failed) {
      if (current !== session) return
      current = null
      clearTimeout(timeout)
      hide?.()
      // Disconnect only the tap. The game's speaker connection stays intact.
      if (tap) {
        try {
          output.disconnect(tap)
        } catch {}
        for (const track of tap.stream.getTracks()) track.stop()
      }
      for (const track of stream?.getVideoTracks() || []) track.stop()
      try {
        if (failed) return notify(tr('Запись прервана', 'Recording interrupted'))
        download(chunks, session.writer.mimeType)
        notify(tr('Запись готова', 'Recording ready'))
      } catch {
        notify(tr('Не удалось сохранить запись', 'Could not save recording'))
      }
    }
    try {
      stream = canvas.captureStream(30)
      tap = output.context.createMediaStreamDestination()
      output.connect(tap)
      stream.addTrack(tap.stream.getAudioTracks()[0])
      const writer = (session.writer = recorder(stream, canvas.width * canvas.height))
      writer.ondataavailable = ({ data }) => {
        if (data.size) chunks.push(data)
      }
      writer.onerror = session.fail = () => finish(true)
      writer.onstop = () => finish(false)
      writer.start(1000)
      timeout = setTimeout(stop, limit)
      hide = indicator()
      notify(tr('Запись начата', 'Recording started'))
    } catch {
      finish(true)
    }
  }

  return { toggle, stop }
}
