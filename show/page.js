import { createReel } from './reel.js'
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
const films = $$('.film'), names = films.map(f => f.querySelector('h2').textContent), N = films.length

// Full films, with sound
const box = $('dialog'), player = box.querySelector('video')
let reel, playing = false
for (const b of $$('[data-film]')) b.onclick = () => {
  $('#ft').textContent = b.closest('.film').querySelector('h2').textContent
  // A sharper copy for bigger screens. Phones and data savers keep the light one.
  const hd = 'hd' in b.dataset && innerWidth >= 900 && !navigator.connection?.saveData
  player.src = `show/full/${b.dataset.film}${hd ? '-1080' : ''}.mp4`; box.showModal(); playing = true; reel?.pause(); player.play().catch(() => {})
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

async function live() {
  const canvas = $('#stage canvas'), wrap = $('#reel'), hero = $('.hero'), rail = $('.rail'), tag = $('.tag'), flood = $('#flood')
  reel = await createReel(canvas)
  root.classList.add('live')
  rail.innerHTML = [...'SANDEEP'].map((c, i) => `<button aria-label="${names[i]}" title="${names[i]}">${c}</button>`).join('')
  const keys = [...rail.children]

  // The story in screen heights: name, dive, then rest and hand-over seven times, then back out through the P.
  const HOLD = .18, DIVE = 1.35, REST = .55, PASS = 1.15, OUT = 1.35, TAIL = .3
  const rest = i => HOLD + DIVE + i * (REST + PASS), end = rest(N - 1) + REST, total = end + OUT + TAIL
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
    const s = { mode: 9, p: 0, a: 0, b: 0, letter: 0 }
    if (u < HOLD + DIVE) return { ...s, mode: 0, p: clamp((u - HOLD) / DIVE) }
    if (u >= end) return { ...s, mode: 0, a: N - 1, b: N - 1, letter: N - 1, p: 1 - clamp((u - end) / OUT) }
    const i = Math.min(N - 1, Math.floor((u - rest(0)) / (REST + PASS))), k = u - rest(i) - REST
    return k <= 0 || i === N - 1 ? { ...s, a: i, b: i } : { ...s, mode: i + 1, a: i, b: i + 1, p: clamp(k / PASS) }
  }
  const top = i => (rest(i) + REST * .5) * H
  // Straight to a project, using the hand-over that belongs to where you are
  function go(i, focus) {
    if (jump) return
    const s = state(pos / H), from = s.mode === 0 ? -1 : s.p > .5 ? s.b : s.a
    if (from === i) return scrollTo({ top: top(i), behavior: 'instant' })
    const base = from < 0 ? { mode: 0, letter: i, a: i, b: i } : { mode: i > from ? Math.min(6, from + 1) : i + 1, a: from, b: i }
    jump = { base, i, at: performance.now(), ms: from < 0 ? 1500 : 1700, p0: from < 0 && s.letter === i ? s.p : 0, focus }
  }
  keys.forEach((b, i) => { b.onclick = () => go(i) })
  $('#fly').onclick = e => { e.preventDefault(); go(0) }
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
    const i = s.mode === 0 ? 0 : s.b
    const to = s.p > .35 ? rest(i) + .03 : s.mode === 0 ? 0 : rest(s.a) + REST - .03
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
      const back = jump.base.mode && jump.base.b < jump.base.a
      s = { letter: 0, ...jump.base, p: jump.p0 + (1 - jump.p0) * e }
      if (back) s.mode = clamp(s.b + 1, 1, 6)
      if (t === 1) { const y = top(jump.i); scrollTo({ top: y, behavior: 'instant' }); pos = scrollY; wasMoving = 0; jump = null }
    }
    current = s
    reel.render(s, now / 1000)
    const name = s.mode === 0
    show(hero, name && s.letter !== N - 1 || (name && jump) ? 1 - clamp(s.p * 5) : 0)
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
  size(); document.fonts?.ready.then(() => reel.floor(hero.offsetTop - 28)); addEventListener('resize', size); hash()
  window.__reel = { reel, state, rest, get pos() { return pos }, H: () => H }
  requestAnimationFrame(frame)
}
if (!calm.matches) live().catch(e => { root.classList.remove('live'); console.info('Showing the plain page.', e.message) })
calm.addEventListener('change', () => location.reload())
