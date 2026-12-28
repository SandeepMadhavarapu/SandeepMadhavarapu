// Six pieces, drawn for this board. Each fits a 100 by 100 square.
export const SHAPES = {
  p: 'M50 20a14 14 0 0 1 9 24.7c6 3 9 7 9 11.3H59c1 11 5 18 13 24v8H28v-8c8-6 12-13 13-24h-9c0-4.300 3-8.300 9-11.300A14 14 0 0 1 50 20Z',
  r: 'M26 18h12v9h7v-9h10v9h7v-9h12v22l-9 7 3 27h6l4 6v8H22v-8l4-6h6l3-27-9-7Z',
  n: 'M36 16l9 8c18 1 31 15 31 38 0 7-1 12-3 18l3 0v8H28v-8c1-12 6-19 17-27l-1-5c-5 5-10 5-13 9l-9 2-6-9 14-21c1-4 3-7 6-9Z',
  b: 'M50 10a6 6 0 0 1 4 10.500c4 3 8 7 11 12L51 47l5 5 13-13c2 9-1 17-8 23l4 6-6 2c1 5 5 8 11 10l4 0v8H26v-8h4c6-2 10-5 11-10l-6-2 4-6C27 52 29 34 46 20.500A6 6 0 0 1 50 10Z',
  q: 'M50 10a6 6 0 0 1 3 11l8 21 14-16a5.500 5.500 0 1 1 6 4L71 62l-5 4 4 12 5 2v8H25v-8l5-2 4-12-5-4L19 30a5.500 5.500 0 1 1 6-4l14 16 8-21a6 6 0 0 1 3-11Z',
  k: 'M46 8h8v7h7v8h-7v8c8-6 27-4 27 12 0 9-6 16-12 22l3 13 4 2v8H24v-8l4-2 3-13c-6-6-12-13-12-22 0-16 19-18 27-12v-8h-7v-8h7Z',
}
export const NAMES = { p: 'pawn', r: 'rook', n: 'knight', b: 'bishop', q: 'queen', k: 'king' }
export const COLORS = { light: '#e6dfcf', dark: '#6f8f85', ground: '#1e221f', mark: '#f0b17c', white: '#ffffff', black: '#141715' }
export const draw = (type, color) => `<path d="${SHAPES[type]}" fill="${COLORS[color === 'w' ? 'white' : 'black']}" stroke="${color === 'w' ? '#141715' : '#f7f4ec'}" stroke-width="${color === 'w' ? 4 : 2.5}" stroke-linejoin="round" paint-order="stroke"/>`
