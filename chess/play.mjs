// The referee. Reads one move from an issue title, checks it, and redraws the board.
// Anyone can play White. Only the owner of this repository can play Black.
import { readFileSync, writeFileSync } from 'node:fs'
import { Chess } from './rules.mjs'
import { COLORS, draw } from './pieces.mjs'
const here = new URL('.', import.meta.url), START = { game: 1, moves: [], past: [] }
export const PAGE = 'https://sandeepmadhavarapu.github.io/SandeepMadhavarapu/chess/'
export const replay = moves => { const c = new Chess(); for (const m of moves) c.move({ from: m.from, to: m.to, promotion: m.promotion }); return c }

export function play(state, title, actor, owner, now = new Date().toISOString()) {
  const m = /^chess: ([a-h][1-8])([a-h][1-8])([qrbn])? \(game (\d{1,5}), move (\d{1,4})\)$/.exec(title)
  if (!m) return { ok: false, say: `I couldn’t read that move. Pick one on the board: ${PAGE}` }
  if (!/^[A-Za-z0-9-]{1,39}(\[bot\])?$/.test(actor)) return { ok: false, say: 'I couldn’t read that account name.' }
  const [, from, to, promotion, game, ply] = m, c = replay(state.moves)
  if (+game !== state.game || +ply !== state.moves.length + 1) return { ok: false, say: `Someone moved before you, so the board has changed. Here is the new position: ${PAGE}` }
  const mine = actor.toLowerCase() === owner.toLowerCase()
  if (c.turn() === 'w' && mine) return { ok: false, say: 'White belongs to visitors.' }
  if (c.turn() === 'b' && !mine) return { ok: false, say: `It’s Sandeep’s turn, so this move has to wait. Watch the board: ${PAGE}` }
  let done; try { done = c.move({ from, to, promotion }) } catch { return { ok: false, say: `${from} to ${to} isn’t a legal move here. Try another: ${PAGE}` } }
  const next = { ...state, moves: [...state.moves, { from, to, ...(promotion ? { promotion } : {}), san: done.san, by: actor, at: now }] }
  let say = mine ? `Sandeep played ${done.san}. It’s White’s move: ${PAGE}` : `${done.san} is on the board. Thanks for playing. Sandeep replies himself, so check back: ${PAGE}`
  if (c.isGameOver()) {
    const result = c.isCheckmate() ? (c.turn() === 'b' ? 'White won' : 'Sandeep won') : 'Draw'
    next.past = [...state.past, { game: state.game, result, moves: next.moves.length, players: [...new Set(next.moves.map(x => x.by))].slice(0, 60), end: now }].slice(-40)
    next.game = state.game + 1; next.moves = []; say = `${done.san}. ${result}. A new game is ready: ${PAGE}`
  }
  return { ok: true, state: next, say }
}
export function board(state) {
  const c = replay(state.moves), last = state.moves.at(-1), b = c.board(); let s = ''
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const at = 'abcdefgh'[f] + (8 - r), p = b[r][f], on = last && (last.from === at || last.to === at)
    s += `<rect x="${f * 60}" y="${r * 60}" width="60" height="60" fill="${on ? COLORS.mark : (r + f) % 2 ? COLORS.dark : COLORS.light}"/>`
    if (p) s += `<g transform="translate(${f * 60 + 3} ${r * 60 + 3}) scale(.54)">${draw(p.type, p.color)}</g>`
  }
  const line = c.turn() === 'w' ? 'Your move. You are White.' : 'Sandeep is thinking.', done = state.past.at(-1)
  const under = last ? `${last.by} played ${last.san}` : done ? `Last game: ${done.result.toLowerCase()} in ${Math.ceil(done.moves / 2)} moves` : 'Nobody has moved yet'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -16 512 582" width="512" height="582" role="img" aria-label="Chess board. ${line} ${under}."><rect x="-16" y="-16" width="512" height="582" fill="${COLORS.ground}"/>${s}<g font-family="Segoe UI,Helvetica,Arial,sans-serif" fill="#f7f4ec"><text x="0" y="516" font-size="23" font-weight="700">${line}</text><text x="0" y="543" font-size="17">${under}</text></g></svg>\n`
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop()) && process.env.TITLE !== undefined) {
  const file = new URL('state.json', here); let state = START; try { state = JSON.parse(readFileSync(file, 'utf8')) } catch {}
  const r = play(state, process.env.TITLE, process.env.ACTOR || '', process.env.OWNER || '')
  if (r.ok) { writeFileSync(file, JSON.stringify(r.state, null, 1) + '\n'); writeFileSync(new URL('board.svg', here), board(r.state)) }
  writeFileSync(process.env.REPLY || '/dev/stdout', r.say + '\n')
}
