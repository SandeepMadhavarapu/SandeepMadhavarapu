// The board. The visitor plays White; engine.mjs answers for Black from a worker, so the page never freezes.
import { Game, at, sq, uci } from './engine.mjs'
import { draw, NAMES } from './pieces.mjs'
const CSS = `.cb{position:relative;display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1;width:100%;border-radius:10px;overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.cb button{position:relative;border:0;padding:0;margin:0;min-width:0;aspect-ratio:1;background:#e6dfcf;cursor:default}.cb button.d{background:#6f8f85}.cb button.last{background:#f0b17c}.cb button.last.d{background:#d9935a}.cb button.can{cursor:grab}.cb button.on{box-shadow:inset 0 0 0 4px #ff4a2e}.cb button.ck{background:#ff4a2e}
.cb button:focus-visible{outline:3px solid #ff4a2e;outline-offset:-3px;z-index:1}.cb .to{cursor:pointer}.cb .to::after{content:"";position:absolute;inset:35%;border-radius:50%;background:#100c16b8}.cb .to.hit::after{inset:6%;background:none;box-shadow:inset 0 0 0 4px #100c16b8}.cb .to:hover::after{background:#ff4a2e}.cb .to.hit:hover::after{background:none;box-shadow:inset 0 0 0 5px #ff4a2e}
.cb i{position:absolute;left:0;top:0;width:12.5%;height:12.5%;pointer-events:none;transform:translate(calc(var(--x)*100%),calc(var(--y)*100%));transition:transform .26s cubic-bezier(.3,.8,.3,1),opacity .2s;z-index:2}.cb i svg{display:block;width:90%;margin:5%;transition:transform .16s;filter:drop-shadow(0 2px 1px #0004)}.cb i.up svg{transform:translateY(-6%) scale(1.08)}.cb i.drag{transition:none;z-index:4}.cb i.gone{opacity:0}.cb i.fall svg{transform:rotate(88deg);transition:transform .7s cubic-bezier(.5,0,.3,1.3)}
.cb .pick{position:absolute;inset:0;z-index:5;background:#100c16b3;display:grid;grid-template-columns:repeat(4,1fr);align-content:center;gap:3%;padding:8%}.cb .pick button{background:#fff;border-radius:10px;cursor:pointer;aspect-ratio:1}.cb .pick button:hover{background:#f0b17c}
@media(prefers-reduced-motion:reduce){.cb i,.cb i svg{transition:none!important}}`
export function mount(root, { say, again, ms = 900 }) {
  if (!document.getElementById('cbcss')) document.head.append(Object.assign(document.createElement('style'), { id: 'cbcss', textContent: CSS }))
  let g, moves, el, sel = null, busy = false, over = '', last = null, worker, id = 0, drag = null
  const pic = p => `<svg viewBox="0 0 100 100" aria-hidden="true">${draw(' pnbrqk'[p & 7], p & 8 ? 'b' : 'w')}</svg>`, put = (i, s) => { i.style.setProperty('--x', s & 7); i.style.setProperty('--y', s >> 4) }
  root.classList.add('cb'); root.setAttribute('role', 'group'); root.setAttribute('aria-label', 'Chess board. You play White.')
  const cells = new Map; let focus = sq('e2')
  function fresh() {
    id++; busy = false; over = ''; last = sel = null; g = new Game(); moves = []; el = new Map; root.replaceChildren(); cells.clear()
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const s = r * 16 + f, b = document.createElement('button'); b.type = 'button'; b.dataset.s = s; cells.set(s, b); root.append(b) }
    for (const s of cells.keys()) if (g.b[s]) { const i = document.createElement('i'); i.innerHTML = pic(g.b[s]); put(i, s); root.append(i); el.set(s, i) }
    if (again) again.hidden = true; paint()
  }
  function paint() {
    const legal = busy || over ? [] : g.legal(), goes = sel == null ? [] : legal.filter(m => (m & 127) === sel).map(m => m >> 7 & 127), from = new Set(legal.map(m => m & 127)), ck = g.check() ? g.k[g.side >> 3] : -1
    for (const [s, b] of cells) {
      const p = g.b[s], to = goes.includes(s)
      b.className = [((s & 7) + (s >> 4)) % 2 ? 'd' : '', last && last.includes(s) ? 'last' : '', from.has(s) ? 'can' : '', s === sel ? 'on' : '', s === ck ? 'ck' : '', to ? 'to' + (p ? ' hit' : '') : ''].join(' ').trim()
      b.tabIndex = s === focus ? 0 : -1; b.setAttribute('aria-label', `${at(s)}, ${p ? (p & 8 ? 'black ' : 'white ') + NAMES[' pnbrqk'[p & 7]] : 'empty'}${to ? ', can move here' : ''}`)
    }
    for (const [s, i] of el) i.classList.toggle('up', s === sel)
  }
  function apply(m) {
    const f = m & 127, t = m >> 7 & 127, pr = m >> 14 & 7, was = g.b[f]; g.make(m); moves.push(uci(m)); const n = g.st.length - 11, c = g.st[n + 1], cs = g.st[n + 2]
    if (c) { const x = el.get(cs); el.delete(cs); x.classList.add('gone'); setTimeout(() => x.remove(), 220) }
    const i = el.get(f); el.delete(f); el.set(t, i); put(i, t); if (pr) i.innerHTML = pic(g.b[t])
    if ((was & 7) === 6 && Math.abs(f - t) === 2) { const a = t > f ? t + 1 : t - 2, b = t > f ? t - 1 : t + 1, r = el.get(a); el.delete(a); el.set(b, r); put(r, b) }
    last = [f, t]; sel = null; over = g.over()
  }
  function finish() {
    const n = Math.ceil(moves.length / 2)
    if (over === 'mate') {
      const k = el.get(g.k[g.side >> 3]); k?.classList.add('fall')
      if (g.side) { say(`Checkmate in ${n}. You beat my engine. Send me that game.`); const r = root.getBoundingClientRect(); window.burst?.(r.x + r.width / 2, r.y + r.height / 2, 90, { c: ['#fff', '#ffd63d', '#ff4a2e', '#8ee6b4'], v: 620, g: 700, l: 1.8 }) } else say(`Checkmate in ${n} moves. Go again?`)
    } else say({ stalemate: 'Stalemate. A draw.', material: 'Not enough pieces left. A draw.', fifty: 'Fifty quiet moves. A draw.', repeat: 'Same position three times. A draw.' }[over])
    if (again) again.hidden = false
  }
  function reply() {
    busy = true; paint(); say('Thinking…'); const mine = id, t0 = performance.now()
    try { worker ??= new Worker(new URL('./engine.mjs', import.meta.url), { type: 'module' }) } catch { say('This browser can’t run the engine.'); return }
    worker.onerror = () => { say('The engine stopped. Start a new game.'); if (again) again.hidden = false; worker = null }
    worker.onmessage = e => setTimeout(() => {
      if (mine !== id) return; const m = g.find(e.data.move), san = g.san(m); apply(m); busy = false; paint(); over ? finish() : say(`Black plays ${san}. ${g.check() ? 'You’re in check.' : 'Your move.'}`)
    }, Math.max(0, 480 - (performance.now() - t0))); worker.postMessage({ moves, ms })
  }
  function go(m) { apply(m); paint(); if (again) again.hidden = false; over ? finish() : reply() }
  function choose(ms2) { const d = document.createElement('div'); d.className = 'pick'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Promote to'); for (const p of [5, 4, 3, 2]) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = pic(p); b.setAttribute('aria-label', NAMES[' pnbrqk'[p]]); b.onclick = e => { e.stopPropagation(); d.remove(); go(ms2.find(m => (m >> 14 & 7) === p)) }; d.append(b) } root.append(d); d.firstChild.focus({ preventScroll: true }) }
  function tap(s) {
    if (busy || over) return; focus = s
    if (sel != null) { const o = g.legal().filter(m => (m & 127) === sel && (m >> 7 & 127) === s); if (o.length > 1) return choose(o); if (o.length) return go(o[0]) }
    const p = g.b[s]; sel = p && !(p & 8) && s !== sel ? s : null
    if (sel != null && !g.legal().some(m => (m & 127) === s)) { say(`That ${NAMES[' pnbrqk'[p & 7]]} can’t move yet.`); sel = null } paint()
  }
  root.addEventListener('click', e => { const b = e.target.closest('button[data-s]'); if (!b || drag?.moved) return; tap(+b.dataset.s) })
  root.addEventListener('keydown', e => { const d = { ArrowUp: -16, ArrowDown: 16, ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !((focus + d) & 0x88)) { e.preventDefault(); focus += d; paint(); cells.get(focus).focus({ preventScroll: true }) } })
  // With a mouse, pieces can be dragged as well
  const over8 = e => { const r = root.getBoundingClientRect(), x = Math.floor((e.clientX - r.x) / r.width * 8), y = Math.floor((e.clientY - r.y) / r.height * 8); return x < 0 || y < 0 || x > 7 || y > 7 ? -1 : y * 16 + x }
  root.addEventListener('pointerdown', e => { drag = null; if (e.pointerType !== 'mouse' || e.button || busy || over) return; const s = over8(e), p = g.b[s]; if (s >= 0 && p && !(p & 8) && g.legal().some(m => (m & 127) === s)) drag = { s, x: e.clientX, y: e.clientY, i: el.get(s), moved: false } })
  addEventListener('pointermove', e => { if (!drag?.i) return; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; if (!drag.moved) { drag.moved = true; sel = drag.s; paint(); drag.i.classList.add('drag') } const r = root.getBoundingClientRect(); drag.i.style.setProperty('--x', (e.clientX - r.x) / r.width * 8 - .5); drag.i.style.setProperty('--y', (e.clientY - r.y) / r.height * 8 - .5) })
  addEventListener('pointerup', e => { if (!drag?.i) return; const d = drag; if (d.moved) { d.i.classList.remove('drag'); put(d.i, d.s); const s = over8(e); sel = d.s; if (s >= 0 && s !== d.s && g.legal().some(m => (m & 127) === d.s && (m >> 7 & 127) === s)) tap(s); else paint() } d.i = null; setTimeout(() => { if (drag === d) drag = null }, 0) })
  if (again) again.onclick = () => { fresh(); say('New game. You’re White.') }
  fresh(); return { get state() { return { moves: [...moves], over, busy, side: g.side } } }
}
