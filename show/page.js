import { createReel } from './reel.js'
import { read, rank, link, fromLink, clean, EXAMPLE } from './fit.js'
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const films = $$('.film'), names = films.map(f => f.querySelector('h2').textContent), N = films.length

// Full films, with sound
const box = $('#film'), player = box.querySelector('video')
let reel, playing = false
for (const b of $$('[data-film]')) b.onclick = () => {
  $('#ft').textContent = b.closest('.film').querySelector('h2').textContent
  player.src = `show/full/${b.dataset.film}.mp4`; box.showModal(); playing = true; reel?.pause(); player.play().catch(() => {})
}
box.querySelector('button').onclick = () => box.close()
box.onclick = e => { if (e.target === box) box.close() }
box.onclose = () => { player.pause(); player.removeAttribute('src'); player.load(); playing = false }

// A row of the list opens onto its own clip
if (matchMedia('(hover:hover)').matches && !calm.matches) for (const a of $$('#list a')) {
  const on = () => {
    let v = a.querySelector('video')
    if (!v) { v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, src: `reel/${a.dataset.v}.mp4`, poster: `reel/${a.dataset.v}.webp` }); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; a.append(v); v.offsetWidth }
    v.play().catch(() => {})
  }
  a.addEventListener('pointerenter', on); a.addEventListener('focus', on)
  a.addEventListener('pointerleave', () => a.querySelector('video')?.pause())
}

// Fit the page to a job post
let tour = null, relayout = () => {}, fitted = null
const ask = $('#ask'), h1 = $('.hero h1'), lead = $('.hero p'), row = $('.hero .row'), original = [h1.innerHTML, lead.innerHTML]
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e }
const code = p => { const a = el('a', /#L|pull/.test(p.url) ? 'See the code' : 'Read the notes'); a.href = p.url; return a }
const nice = at => { const i = films.findIndex(f => f.id === at); return i < 0 ? at : names[i] }
function fit(name, r) {
  fitted = rank(r.have); if (!fitted.length) fitted = null
  const asked = r.have.length + r.learning.length + r.gaps.length
  h1.replaceChildren(el('span', name ? `Hello, ${name}.` : 'Here’s what fits.'), ' ', el('span', `${r.have.length} of ${asked}, with proof.`))
  lead.textContent = fitted ? `I read the post for ${asked} skills and found my own public code for ${r.have.length}. The letters still lit are the projects that fit best.` : `My smaller projects answer this one best. The proof is in the list below.`
  $('#fly').textContent = fitted ? `Fly through the best ${fitted.length}` : 'Fly in'
  $('#see').hidden = $('#again').hidden = false; $('#cv').hidden = true
  films.forEach((f, i) => {
    f.querySelector('.why')?.remove(); const on = fitted?.some(q => q.i === i)
    f.classList.toggle('fits', !!on); f.style.order = on ? fitted.findIndex(q => q.i === i) - 9 : ''
    if (!on) return
    const ul = el('ul', '', 'why')
    for (const s of r.have) { const p = s.proof.find(p => p.at === f.id); if (!p || ul.children.length > 3) continue
      const li = el('li'); li.append(el('b', s.name), ` ${p.say}. `); if (p.url) li.append(code(p)); ul.append(li) }
    f.querySelector('.say').after(ul)
  })
  const out = $('#fit'), rows = $('#rows'); out.hidden = false; rows.replaceChildren()
  $('#fit h2').textContent = name ? `${name}’s list, with proof.` : 'Your list, with proof.'
  for (const s of r.have) { const li = el('li'), d = el('div'); li.append(el('b', s.name), d)
    for (const p of s.proof) { const q = el('p'); q.append(`${nice(p.at)}: ${p.say}. `); if (p.url) q.append(code(p)); d.append(q) } rows.append(li) }
  const say = (id, list, f) => { const e = $(id); e.hidden = !list.length; e.querySelector('p').textContent = list.map(f).join(' ') }
  say('#learning', r.learning, s => `${s.name}: ${s.say}.`); say('#gaps', r.gaps, s => s.name + '.')
  $('#share').onclick = async e => { const b = e.currentTarget, u = link(name, r); $('#url').value = u; $('#url').hidden = false
    try { await navigator.clipboard.writeText(u); b.textContent = 'Link copied' } catch { $('#url').focus(); $('#url').select(); b.textContent = 'Copy it from the box' } setTimeout(() => { b.textContent = 'Copy a link to this version' }, 2600) }
  if (tour) tour(fitted && fitted.map(f => f.i)); else scrollTo({ top: 0, behavior: 'instant' })
}
function unfit() {
  fitted = null; h1.innerHTML = original[0]; lead.innerHTML = original[1]; $('#fly').textContent = 'Fly in'
  $('#see').hidden = $('#again').hidden = $('#fit').hidden = true; $('#cv').hidden = false
  films.forEach(f => { f.querySelector('.why')?.remove(); f.classList.remove('fits'); f.style.order = '' })
  if (/^#for-/.test(location.hash)) history.replaceState(null, '', location.pathname); tour?.(null)
}
const post = $('#post'), note = $('#note')
const open = () => { note.textContent = ''; ask.showModal(); reel?.pause(); playing = true; post.focus() }
for (const b of $$('[data-ask]')) b.onclick = open
ask.onclose = () => { playing = false }
ask.onclick = e => { if (e.target === ask) ask.close() }
$('#cancel').onclick = () => ask.close()
$('#sample').onclick = () => { post.value = EXAMPLE; $('#who').value = ''; note.textContent = 'Example added. Press Show me the match.' }
$('#again').onclick = unfit
$('#see').onclick = e => { e.preventDefault(); $('#fit').scrollIntoView({ behavior: calm.matches ? 'auto' : 'instant' }) }
$('#askform').onsubmit = e => {
  e.preventDefault(); const r = read(post.value)
  if (!r.have.length) { note.textContent = post.value.trim() ? 'I couldn’t find any skills in that text. Paste the part that lists the requirements.' : 'Paste a job post first, or try the example.'; post.focus(); return }
  ask.close(); fit(clean($('#who').value), r)
}
const arrive = () => { const f = fromLink(location.hash); if (f) fit(f.name, f.r); else if (location.hash === '#match') open() }
addEventListener('hashchange', arrive)

async function live() {
  const canvas = $('#stage canvas'), wrap = $('#reel'), hero = $('.hero'), rail = $('.rail'), tag = $('.tag'), flood = $('#flood')
  reel = await createReel(canvas)
  root.classList.add('live')
  rail.innerHTML = [...'SANDEEP'].map((c, i) => `<button aria-label="${names[i]}" title="${names[i]}">${c}</button>`).join('')
  const keys = [...rail.children]

  // The story in screen heights: name, dive, then rest and hand-over seven times, then back out through the P.
  const HOLD = .18, DIVE = 1.35, REST = .55, PASS = 1.15, OUT = 1.35, TAIL = .3
  let order = films.map((_, i) => i), end, total
  const rest = k => HOLD + DIVE + k * (REST + PASS)
  const measure = () => { end = rest(order.length - 1) + REST; total = end + OUT + TAIL }
  measure()
  // Which hand-over joins two films. Each belongs to the film it leaves, except the last film's, which has none.
  const pass = (i, j) => i < 6 ? i + 1 : Math.max(1, j)
  let H = innerHeight, W = innerWidth, pos = scrollY, jump = null, shown = true, lost = false
  function size() {
    // Phone address bars change the height while scrolling. Ignore that, or the page jumps.
    const w = document.documentElement.clientWidth, h = $('#stage').clientHeight
    if (w === W && Math.abs(h - H) < 2 && canvas.width > 300) return
    const at = pos / H; W = w; H = h
    reel.resize(W, H, Math.min(devicePixelRatio || 1, W < 760 ? 1.5 : 1.6, 2300 / Math.max(W, 1)))
    reel.floor(hero.offsetTop - 28)
    wrap.style.height = (total + 1) * H + 'px'
    if (canvas.dataset.ready) { pos = at * H }
    canvas.dataset.ready = 1
  }
  function state(u) {
    const first = order[0], last = order[order.length - 1], s = { mode: 9, p: 0, a: first, b: first, letter: first, k: 0 }
    if (u < HOLD + DIVE) return { ...s, mode: 0, p: clamp((u - HOLD) / DIVE) }
    if (u >= end) return { ...s, mode: 0, a: last, b: last, letter: last, out: true, k: order.length - 1, p: 1 - clamp((u - end) / OUT) }
    const k = Math.min(order.length - 1, Math.floor((u - rest(0)) / (REST + PASS))), d = u - rest(k) - REST, i = order[k], j = order[k + 1]
    return d <= 0 || j === undefined ? { ...s, a: i, b: i, k } : { ...s, mode: pass(i, j), a: i, b: j, k, p: clamp(d / PASS) }
  }
  const top = i => (rest(order.indexOf(i)) + REST * .5) * H
  function setOrder(list) {
    order = list; measure(); wrap.style.height = (total + 1) * H + 'px'
    keys.forEach((b, i) => { b.hidden = !order.includes(i); b.style.order = order.indexOf(i) }); reel.light(order.length === N ? null : order)
  }
  // Straight to a project, using the hand-over that belongs to where you are
  function go(i, focus) {
    if (jump) return
    if (!order.includes(i)) setOrder([...order, i])
    const s = state(pos / H), from = s.mode === 0 ? -1 : s.p > .5 ? s.b : s.a
    if (from === i) return scrollTo({ top: top(i), behavior: 'instant' })
    const base = from < 0 ? { mode: 0, letter: i, a: i, b: i } : { mode: pass(from, i), a: from, b: i }
    jump = { base, i, at: performance.now(), ms: from < 0 ? 1500 : 1700, p0: from < 0 && s.letter === i ? s.p : 0, focus }
  }
  keys.forEach((b, i) => { b.onclick = () => go(i) })
  $('#fly').onclick = e => { e.preventDefault(); go(order[0]) }
  $('.me').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }) }
  addEventListener('hashchange', hash)
  function hash() { const i = films.findIndex(f => '#' + f.id === location.hash); if (i >= 0) { scrollTo({ top: top(i), behavior: 'instant' }); pos = top(i) } }

  // The letters answer the pointer
  let over = -1
  const point = e => {
    const s = current; if (!s || s.mode !== 0 || s.p > .08) return -1
    return reel.letterAt(e.clientX, e.clientY - canvas.getBoundingClientRect().top)
  }
  const stage = $('#stage')
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { over = e.target === canvas ? point(e) : -1; reel.hover(over); stage.style.cursor = over < 0 ? '' : 'pointer' } })
  stage.addEventListener('pointerleave', () => { over = -1; reel.hover(-1) })
  stage.addEventListener('click', e => { if (e.target === canvas) { const i = point(e); if (i >= 0) go(i) } })

  // Stop halfway and the page finishes the move for you
  let idle = 0, settle = null, touching = false, wasMoving = 0
  const stop = () => { settle = null; idle = performance.now() }
  for (const n of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(n, stop, { passive: true })
  addEventListener('touchstart', () => { touching = true }, { passive: true })
  for (const n of ['touchend', 'touchcancel']) addEventListener(n, () => { touching = false; idle = performance.now() }, { passive: true })
  addEventListener('scroll', () => { if (!settle) { idle = performance.now(); wasMoving = 1 } }, { passive: true })
  function finish(now) {
    if (settle) {
      const t = clamp((now - settle.at) / settle.ms); scrollTo({ top: settle.from + (settle.to - settle.from) * ease(t), behavior: 'instant' })
      if (t === 1) { settle = null; wasMoving = 0 }
      return
    }
    if (!wasMoving || touching || jump || now - idle < 260) return
    const u = scrollY / H, s = state(u); wasMoving = 0
    if (s.mode === 9 || s.p <= .03 || s.p >= .97 || u > end) return
    const to = s.mode === 0 ? (s.p > .35 ? rest(0) + .03 : 0) : s.p > .35 ? rest(s.k + 1) + .03 : rest(s.k) + REST - .03
    settle = { from: scrollY, to: to * H, at: now, ms: 500 + Math.abs(to - u) * 900 }
  }

  let current, before = 0, label = ''
  function show(el, v, w) {
    el.style.opacity = v; el.style.visibility = v > .02 ? 'visible' : 'hidden'; el.inert = v < .5
    if (w !== undefined) el.style.setProperty('--w', w + '%')
  }
  function frame(now) {
    requestAnimationFrame(frame)
    if (lost || playing || document.hidden) return
    finish(now)
    const inView = wrap.getBoundingClientRect().bottom > 0
    root.classList.toggle('past', wrap.getBoundingClientRect().bottom < H - 4)
    if (!inView) { if (shown) { reel.pause(); shown = false; root.classList.remove('dark') } return }
    shown = true
    const dt = Math.min(60, now - before); before = now
    const target = scrollY; pos += (target - pos) * (1 - Math.pow(.86, dt / 16.7)); if (Math.abs(target - pos) < .5) pos = target
    let s = state(pos / H)
    if (jump) {
      const t = clamp((now - jump.at) / jump.ms), e = jump.base.mode === 0 ? t * t * (3 - 2 * t) : ease(t) * .35 + t * .65
      s = { letter: 0, ...jump.base, p: jump.p0 + (1 - jump.p0) * e }
      if (t === 1) { const y = top(jump.i); scrollTo({ top: y, behavior: 'instant' }); pos = scrollY; wasMoving = 0; jump = null }
    }
    current = s
    reel.render(s, now / 1000)
    const name = s.mode === 0
    show(hero, name && !s.out ? 1 - clamp(s.p * 5) : 0)
    films.forEach((f, i) => {
      let v = 0
      if (s.mode === 9) v = i === s.a ? 1 : 0
      else if (name) v = i === s.letter ? clamp((s.p - .82) / .16) : 0
      else v = i === s.a ? 1 - clamp(s.p / .2) : i === s.b ? clamp((s.p - .8) / .18) : 0
      show(f, v, 50 + 50 * v)
    })
    const on = name ? (s.p > .8 ? s.letter : -1) : s.p > .5 ? s.b : s.a
    keys.forEach((b, i) => b.setAttribute('aria-current', i === on)); rail.classList.toggle('gone', name && s.p < .8)
    root.classList.toggle('dark', !name || s.p > .62)
    const b = name && s.p < .05 && over >= 0 ? reel.letterBox(over) : null
    tag.style.opacity = b ? 1 : 0
    if (b) { tag.textContent = names[over]; tag.style.left = clamp(b.x + b.w * .04, 16, W - 120) + 'px'; tag.style.top = b.y + b.h + 8 + 'px' }
    if (s.a === 4 || s.b === 4) { const l = reel.floodLabel(); if (l && l !== label) { label = l; flood.textContent = l } }
  }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; root.classList.remove('live', 'dark'); wrap.style.height = ''; films.forEach(f => { f.style = f.getAttribute('data-s'); f.inert = false }); hero.style = ''; hero.inert = false })
  films.forEach(f => f.setAttribute('data-s', f.getAttribute('style')))
  setOrder(order); size(); document.fonts?.ready.then(() => reel.floor(hero.offsetTop - 28)); addEventListener('resize', size); hash()
  window.__reel = { reel, state, rest, get pos() { return pos }, H: () => H }
  requestAnimationFrame(frame)
  relayout = () => { reel.floor(hero.offsetTop - 28) }
  tour = list => { setOrder(list || films.map((_, i) => i)); relayout(); scrollTo({ top: 0, behavior: 'instant' }); pos = 0 }
  tour(fitted && fitted.map(f => f.i)); hash()
}
arrive()
if (!calm.matches) live().catch(e => { root.classList.remove('live'); console.info('Showing the plain page.', e.message) })
calm.addEventListener('change', () => location.reload())
