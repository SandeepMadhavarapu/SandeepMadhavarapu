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
  player.src = `show/full/${b.dataset.film}${hd ? '-hd' : ''}.mp4`; box.showModal(); playing = true; reel?.pause(); player.play().catch(() => {})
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
  // With the live world all of it is one camera move, and g says how far along it you are: project i rests at 2i + 1.
  const world = reel.world, HOLD = world ? .1 : .18, DIVE = world ? 1.5 : 1.35, REST = world ? .42 : .55, OUT = world ? 1.1 : 1.35, TAIL = .3
  const LEGS = world ? [1.9, 1.25, .95, 1.15, 1.2, 1.1] : Array(6).fill(1.15), starts = [HOLD + DIVE]; LEGS.forEach((l, i) => starts.push(starts[i] + REST + l))
  const rest = i => starts[i], end = rest(N - 1) + REST, total = end + OUT + TAIL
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
    if (u < HOLD + DIVE) return { ...s, mode: 0, p: clamp((u - HOLD) / DIVE), g: clamp((u - HOLD) / DIVE) }
    if (u >= end) return { ...s, mode: 0, a: N - 1, b: N - 1, letter: N - 1, p: 1 - clamp((u - end) / OUT), g: 0, at: 2 * N - .7 }
    let i = N - 1; while (i && u < rest(i)) i--
    const k = u - rest(i) - REST, p = clamp(k / (LEGS[i] || 1)), g = 2 * i + 1 + (k <= 0 ? (u - rest(i)) / REST * .3 : .3 + p * 1.7)
    return k <= 0 || i === N - 1 ? { ...s, a: i, b: i, g } : { ...s, mode: i + 1, a: i, b: i + 1, p, g }
  }
  const top = i => (rest(i) + REST * .5) * H
  // Straight to a project, using the hand-over that belongs to where you are
  function go(i, focus) {
    if (jump) return
    const s = state(pos / H), from = s.mode === 0 ? -1 : s.p > .5 ? s.b : s.a
    if (from === i) return scrollTo({ top: top(i), behavior: 'instant' })
    const base = from < 0 ? { mode: 0, letter: i, a: i, b: i } : { mode: i > from ? Math.min(6, from + 1) : i + 1, a: from, b: i }
    const near = 2 * i + 1.15, next = from >= 0 && Math.abs(i - from) === 1
    // Next door: fly there. Further away: dissolve between two moving views.
    jump = { base, g: [s.g, near], far: world && from >= 0 && !next, i, at: performance.now(), ms: world ? (from < 0 ? 2300 : next ? (Math.min(i, from) ? 3000 : 3600) : 1700) : from < 0 ? 1500 : 1700, p0: from < 0 && s.letter === i ? s.p : 0, focus }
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
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') reel.point(e.clientX / W * 2 - 1, e.clientY / H * 2 - 1); if (e.pointerType === 'mouse') { over = e.target === canvas ? point(e) : -1; reel.hover(over); stage.style.cursor = over < 0 ? '' : 'pointer' } })
  stage.addEventListener('pointerleave', () => { over = -1; reel.hover(-1); reel.point(0, 0) })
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
    if (reel.world) return // in the live world every moment is a view, so nothing takes over
    if (s.mode === 9 || s.p <= .03 || s.p >= .97 || u > end) return
    const i = s.mode === 0 ? 0 : s.b
    const to = s.p > .35 ? rest(i) + .03 : s.mode === 0 ? 0 : rest(s.a) + REST - .03
    settle = { from: scrollY, to: to * H, at: now, ms: 500 + Math.abs(to - u) * 900 }
  }

  // Slow device: draw the world a little smaller rather than drop frames.
  let slow = 0, seen = 0, want = 0, lastG = 0
  function tune(dt, s) {
    if (!reel.world) return
    if (want && s.mode === 9 && s.g === lastG) { world.quality = want; want = 0; return } // resizing takes a moment, so wait until the view is still
    lastG = s.g; if (want || !(s.g > 0) || dt > 1000) return
    seen++; slow += dt > 25 ? 1 : 0
    if (seen < 45 && slow < 15) return
    if (slow > 14) { if (world.quality > .5) { want = Math.max(.5, world.quality - .17); if (dt > 40) { world.quality = want; want = 0 } } else if (dt > 40) reel.films() } // still crawling: play the films
    seen = slow = 0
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
    const gap = now - before, dt = Math.min(60, gap); before = now
    const target = scrollY; pos += (target - pos) * (1 - Math.pow(.86, dt / 16.7)); if (Math.abs(target - pos) < .5) pos = target
    let s = state(pos / H)
    if (jump) {
      const t = clamp((now - jump.at) / jump.ms), e = jump.base.mode === 0 ? t * t * (3 - 2 * t) : ease(t) * .35 + t * .65
      const back = jump.base.mode && jump.base.b < jump.base.a
      s = { letter: 0, ...jump.base, p: jump.p0 + (1 - jump.p0) * e }
      s.g = jump.base.mode === 0 ? (jump.i ? 0 : s.p) : jump.g[0] + (jump.g[1] - jump.g[0]) * (t * t * (3 - 2 * t))
      if (jump.base.mode === 0 && !jump.i) s.g = s.p * 1.15
      if (jump.far) { const d = Math.sign(jump.i - jump.base.a) * .22; s.far = { from: clamp(jump.g[0] + d * e, 0, 13.3), to: clamp(jump.g[1] - d * (1 - e), 1, 13.3), t }; s.g = 0 }
      if (back) s.mode = clamp(s.b + 1, 1, 6)
      if (t === 1) { const y = top(jump.i); scrollTo({ top: y, behavior: 'instant' }); pos = scrollY; wasMoving = 0; jump = null }
    }
    current = s
    reel.render(s, now / 1000)
    const name = s.mode === 0
    show(hero, name && s.letter !== N - 1 || (name && jump) ? 1 - clamp(s.p * (world ? 14 : 5)) : 0)
    films.forEach((f, i) => {
      let v = 0
      if (s.mode === 9) v = i === s.a ? 1 : 0
      else if (name) v = i === s.letter ? clamp((s.p - .82) / .16) : 0
      else v = i === s.a ? 1 - clamp(s.p / .2) : i === s.b ? clamp((s.p - .8) / .18) : 0
      show(f, v, 50 + 50 * v)
    })
    const on = name ? (s.p > .8 ? s.letter : -1) : s.p > .5 ? s.b : s.a
    keys.forEach((b, i) => b.setAttribute('aria-current', i === on)); rail.classList.toggle('gone', name && s.p < .8)
    root.classList.toggle('flying', !!reel.world && (name ? s.p > .07 && s.p < .66 : s.g > 3.85 && s.g < 4.55))
    tune(gap, s)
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
