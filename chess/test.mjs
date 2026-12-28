import assert from 'node:assert/strict'
import { play, board, replay } from './play.mjs'
const O = 'SandeepMadhavarapu', T = (s, m) => `chess: ${m} (game ${s.game}, move ${s.moves.length + 1})`
let s = { game: 1, moves: [], past: [] }
const go = (m, who) => { const r = play(s, T(s, m), who, O); assert(r.ok, m + ' ' + r.say); s = r.state }
const no = (t, who, re) => { const r = play(s, t, who, O); assert(!r.ok); assert.match(r.say, re) }
no(T(s, 'e2e5'), 'guest', /legal/); no(T(s, 'e7e5'), 'guest', /legal/); no(T(s, 'e2e4'), O, /visitors/)
no('chess: e2e4', 'guest', /read that move/); no('chess: e2e4 (game 1, move 1); rm -rf /', 'guest', /read that move/); no(T(s, 'e2e4'), '<svg>', /account/)
go('e2e4', 'guest'); no('chess: d2d4 (game 1, move 1)', 'late', /moved before/); no(T(s, 'e7e5'), 'guest', /Sandeep’s turn/)
go('e7e5', O.toLowerCase()); assert.match(board(s), /Your move/)
// Scholar's mate ends the game and opens the next
go('f1c4', 'a'); go('b8c6', O); go('d1h5', 'b'); go('g8f6', O); go('h5f7', 'c')
assert.equal(s.game, 2); assert.equal(s.past[0].result, 'White won'); assert.equal(s.moves.length, 0); assert.match(board(s), /Last game: white won in 4 moves/)
// Castling, en passant and promotion survive a replay
for (const [i, m] of ['e2e4', 'a7a6', 'e4e5', 'd7d5', 'e5d6', 'a6a5', 'd6c7', 'a5a4', 'c7b8q', 'a4a3', 'g1f3', 'a3b2', 'f1e2', 'b2a1q', 'e1g1'].entries()) go(m, i % 2 ? O : 'guest')
assert.equal(s.moves.at(-1).san, 'O-O'); assert.equal(s.moves[4].san, 'exd6'); assert.match(s.moves[8].san, /=Q/); assert.equal(replay(s.moves).turn(), 'b')
no(T(s, 'a1b1x'), O, /read/)
console.log('Chess referee: rules, turns, stale moves, hostile titles and endings pass')
