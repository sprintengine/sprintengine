// Mounts the app clone in the homepage's right card, places it on the card and
// plays its two scenes in a loop. With reduced motion it shows the finished
// chat as a still, and nothing moves.

const clone = document.getElementById('clone')
clone.innerHTML = [
  typeof desktopHtml === 'function' ? desktopHtml() : '',
  windowHtml(),
  typeof devWindowHtml === 'function' ? devWindowHtml() : '',
  typeof phoneHtml === 'function' ? phoneHtml() : '',
].join('')
const win = clone.querySelector('.ac-win')
const devWin = clone.querySelector('.ac-devwin')
const phone = clone.querySelector('.ac-phone')
const dock = clone.querySelector('.ac-dock-bar')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const $$ = (sel) => [...clone.querySelectorAll(sel)]

// The window is drawn at the app's own size at every width, so its text reads
// as it does in the app. It sits at a fixed inset from the card's top and
// left, ends above the dock, and runs off the card's right edge, where the
// card crops it. Only on narrow, phone-sized screens is it drawn smaller, so
// that the rail, the chat list and the chat still fit across the card.
function fitClone() {
  const w = clone.clientWidth
  const h = clone.clientHeight
  const narrow = innerWidth < 960
  const wide = innerWidth >= 1500 && phone
  const s = narrow ? Math.min(1, (w - 32) / 700) : 1
  const left = narrow ? 16 : 50
  const top = narrow ? 20 : 56
  const dockH = dock ? 64 * s + (narrow ? 10 : 14) : 0
  const bottom = (dock ? dockH + 14 : 56) * (narrow ? 0.7 : 1)
  const height = Math.max(360, (h - top - bottom) / s)
  win.style.height = `${height}px`
  win.style.transform = `translate(${left}px, ${top}px) scale(${s})`

  // The dev server's window stands in front of the main one, lower down and to
  // the right. When the phone shows, it starts further left, over the chat
  // list, so that its tests stay in view beside the phone. The lines of
  // Claude Code that it covers are kept clear.
  if (devWin) {
    const dTop = Math.round(height * 0.44)
    const dLeft = wide ? 60 : 200
    devWin.style.height = `${height - dTop + 8}px`
    devWin.style.transform = `translate(${left + dLeft * s}px, ${top + dTop * s}px) scale(${s})`
    clone.style.setProperty('--cover', `${height - 4 - dTop}px`)
  }

  // From 1500px up the phone stands at the bottom right, and the dock moves
  // to the middle of the space to its left so that the phone doesn't cover it.
  if (phone) phone.hidden = !wide
  let dockRoom = w
  if (wide) {
    const ph = Math.min(h * 0.6, 560)
    const pw = 390 * (ph / 844)
    phone.style.transform = `translate(${w - 24 - pw}px, ${h - 24 - ph}px) scale(${ph / 844})`
    dockRoom = w - 24 - pw
  }
  if (dock) {
    dock.style.transform = `translate(${(dockRoom - dock.offsetWidth * s) / 2}px, ${h - dockH}px) scale(${s})`
  }
}

// The feeds follow their newest line, as a chat scrolled to its end does. A
// chart that the agent drew stays in view while there is room for it.
function follow(smooth = false) {
  $$('.ac-follow, .ac-term-screen').forEach((el) => {
    let to = el.scrollHeight - el.clientHeight
    const visual = el.querySelector('.ac-visual:not([hidden]), .ap-visual:not([hidden])')
    if (visual) to = Math.min(to, visual.offsetTop - 12)
    el.scrollTo({ top: to, behavior: smooth && !reduced ? 'smooth' : 'auto' })
  })
}

addEventListener('resize', () => { fitClone(); follow() })
fitClone()
document.fonts?.ready.then(() => { fitClone(); follow() })

// One row in the chat list is selected: the chat that the scene shows.
function select(id) {
  $$('.ac-row').forEach((r) => r.classList.toggle('sel', r.dataset.chat === id))
}

function setTasks(done) {
  $$('.ac-tasks').forEach((el) => { el.innerHTML = taskRing(done, 3) })
  $$('.ac-tasks-count').forEach((el) => { el.textContent = `${done}/3` })
}

// The chart's chat is working until its reply is finished.
function setWorking(on) {
  $$('.ac-row[data-chat="chart"] .ac-seat').forEach((seat) => {
    seat.classList.toggle('working', on)
    seat.innerHTML = on ? `${WORKING}1m` : 'now'
  })
}

function showBeat(n) {
  $$(`[data-beat="${n}"]`).forEach((el) => { el.hidden = false; el.classList.add('ac-enter') })
  follow(true)
}

// The chat at its end: every beat shown and every row settled.
function finishChat() {
  for (let n = 1; n <= 6; n++) showBeat(n)
  $$('.ac-fold').forEach((f) => f.classList.remove('running'))
  clone.classList.add('ac-drawn')
  setTasks(3)
  setWorking(false)
}

function resetChat() {
  $$('[data-beat]').forEach((el) => { el.hidden = true; el.classList.remove('ac-enter') })
  $$('.ac-fold').forEach((f) => f.classList.add('running'))
  clone.classList.remove('ac-drawn')
  setTasks(1)
  setWorking(true)
}

// Terminal lines appear at their moments; a typed line types itself out.
function resetTerms() {
  $$('.tl').forEach((l) => { l.hidden = true })
  $$('.t-type').forEach((t) => { t.textContent = ''; t.classList.remove('done') })
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function typeOut(el) {
  const text = el.dataset.text
  for (let i = 1; i <= text.length; i++) { el.textContent = text.slice(0, i); await wait(32) }
  el.classList.add('done')
}

async function playTerms() {
  const lines = $$('.tl').sort((a, b) => a.dataset.t - b.dataset.t)
  const start = performance.now()
  for (const l of lines) {
    const at = +l.dataset.t * 1000 - (performance.now() - start)
    if (at > 0) await wait(at)
    l.hidden = false
    const typed = l.querySelector('.t-type')
    if (typed) typeOut(typed)
    if (+l.dataset.t >= 4.6) $$('.until-4').forEach((u) => { u.hidden = true })
    follow()
  }
}

async function playChat() {
  resetChat()
  await wait(700); showBeat(1)
  await wait(900); showBeat(2)
  await wait(1900); $$('.ac-thought').forEach((f) => f.classList.remove('running')); showBeat(3)
  await wait(1800); $$('.ac-ran').forEach((f) => f.classList.remove('running')); setTasks(2)
  await wait(500); showBeat(4)
  await wait(1000); showBeat(5); clone.classList.add('ac-drawn')
  await wait(2600); showBeat(6); setTasks(3); setWorking(false)
}

async function loop() {
  for (;;) {
    clone.dataset.scene = 'chat'
    select('chart')
    await playChat()
    await wait(5200)
    resetTerms()
    clone.dataset.scene = 'term'
    select('dev')
    await playTerms()
    await wait(4200)
  }
}

if (reduced) {
  finishChat()
  $$('.t-type').forEach((t) => { t.textContent = t.dataset.text; t.classList.add('done') })
} else {
  loop()
}
