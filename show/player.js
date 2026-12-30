// Number 10. A footballer made of about two thousand small cubes on thirteen joints. Every move is worked out here, not recorded.
const hex = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2)
const SKIN = '#a9683f', HAIR = '#17100d', BLUE = '#0b4aa2', RED = '#a3073f', GOLD = '#f2bd1d', SKY = '#79b4e6', WHITE = '#f5f3ee', BLACK = '#15141a', NAVY = '#0a2357'
// [first kit, second kit]
const C = { skin: [SKIN, SKIN], hair: [HAIR, HAIR], a: [BLUE, SKY], b: [RED, WHITE], num: [GOLD, BLACK], short: [NAVY, BLACK], sock: [NAVY, WHITE], band: [RED, SKY], boot: [GOLD, GOLD], sole: [WHITE, WHITE], eye: [BLACK, BLACK], ball: ['#ff4a2e', '#ff4a2e'], patch: ['#fff1e6', '#fff1e6'] }
const lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }
const TEN = ['.#..##.', '##.#..#', '.#.#..#', '.#.#..#', '.#.#..#', '.#.#..#', '.#..##.']
const limb = (len, r0, r1, f) => (x, y, z) => { const t = Math.min(1, Math.max(0, -z / len)), r = f ? f(z, lerp(r0, r1, t)) : lerp(r0, r1, t), dz = z > 0 ? z : z < -len ? z + len : 0; return Math.hypot(x, y, dz) < r }
const SHAPE = [
  [5.6, 4, 5, (x, y, z) => (x / 5.3) ** 2 + (y / 3.6) ** 2 + ((z - .5) / 4) ** 2 < 1 && 'short'],
  [7, 5, 16, (x, y, z) => { if (z < -.5 || z > 15.4) return; const w = z < 11 ? lerp(4.7, 6.3, sm(0, 10, z)) : lerp(6.3, 2.6, ((z - 11) / 4.4) ** 1.7), d = z < 11 ? lerp(3.1, 3.7, sm(0, 9, z)) : lerp(3.7, 2.1, (z - 11) / 4.4); if (Math.abs(x / w) ** 2.7 + Math.abs(y / d) ** 2.7 > 1) return; if (y < -d * .3) { const c = Math.floor(x + 3.5), r = 6 - Math.floor(z - 4); if (r >= 0 && r < 7 && TEN[r][c] === '#') return 'num' } return z > 14.3 ? 'num' : Math.floor((x + 21) / 2) % 2 ? 'a' : 'b' }],
  [5, 5, 11, (x, y, z) => { if (z < 1.6 && z > -1 && Math.hypot(x, y) < 1.8) return 'skin'; const q = (x / 3.5) ** 2 + ((y - .25) / 3.9) ** 2 + ((z - 5.4) / 4.3) ** 2, h = z > 7.2 || y < -.4 && z > 3.4 || Math.abs(x) > 2.4 && y < 1.1 && z > 4.6; if (h && (x / 4) ** 2 + ((y - .1) / 4.4) ** 2 + ((z - 5.6) / 4.85) ** 2 < 1) return 'hair'; if (q < 1) return y > 2.9 && z > 4.9 && z < 6.1 && Math.abs(Math.abs(x) - 1.5) < .6 ? 'eye' : y > 2.6 && z > 2.9 && z < 3.7 && Math.abs(x) < 1.6 ? 'sole' : 'skin' }],
  ...[0, 1].flatMap(() => [
    [3, 3, 10, (x, y, z) => limb(7, 1.9, 1.6, (z, r) => z > -4.6 ? 2.35 : r)(x, y, z) && (z > -4.6 ? z < -3.7 ? 'num' : 'b' : 'skin')],
    [2.5, 2.5, 10, (x, y, z) => (limb(6.4, 1.6, 1.2)(x, y, z) || Math.hypot(x, y * .8, z + 7.4) < 1.6) && 'skin']]),
  ...[0, 1].flatMap(() => [
    [4, 4, 13, (x, y, z) => limb(10, 2.8, 2.1, (z, r) => z > -6.6 ? 3.2 : r)(x, y, z) && (z > -6.6 ? 'short' : 'skin')],
    [3, 3, 13, (x, y, z) => limb(10, 2.15, 1.45, (z, r) => z < -2 && z > -7 ? r + .3 : r)(x, y + (z < -2 && z > -7 ? .25 : 0), z) && (z > -1.4 ? 'skin' : z > -3 ? 'band' : 'sock')],
    [2.6, 6, 4, (x, y, z) => Math.abs(x / 1.95) ** 2.4 + Math.abs((y - 1.5) / 3.8) ** 2.4 + Math.abs((z + .7) / 1.75) ** 2.4 < 1 && (z < -1.6 ? 'sole' : 'boot')]]),
  [5, 5, 5, (x, y, z) => { const r = Math.hypot(x, y, z); if (r > 4.3) return; for (const [a, b, c] of ICO) if ((x * a + y * b + z * c) / r > .915) return 'patch'; return 'ball' }]]
const G = (1 + Math.sqrt(5)) / 2, GL = Math.hypot(1, G), ICO = []; for (const s of [-1, 1]) for (const t of [-1, 1]) ICO.push([0, s / GL, t * G / GL], [s / GL, t * G / GL, 0], [t * G / GL, 0, s / GL])
export const N = SHAPE.length, BALL = N - 1
export function voxels() {
  const out = []
  SHAPE.forEach(([X, Y, Z, f], part) => { const at = (x, y, z) => f(x + .5, y + .5, z + .5); for (let z = -Math.ceil(Z); z < Z; z++) for (let y = -Math.ceil(Y); y < Y; y++) for (let x = -Math.ceil(X); x < X; x++) { const c = at(x, y, z); if (!c) continue; const e = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(d => at(x + d[0], y + d[1], z + d[2]) ? 0 : 1); if (!e.some(Boolean)) continue
    // smooth normal: which way is out, looked up over a small neighbourhood
    let nx = 0, ny = 0, nz = 0; for (let k = -2; k < 3; k++) for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) if (!at(x + i, y + j, z + k)) { nx += i; ny += j; nz += k } const l = Math.hypot(nx, ny, nz) || 1; out.push(x + .5, y + .5, z + .5, nx / l, ny / l, nz / l, ...hex(C[c][0]), ...hex(C[c][1]), part) } })
  return new Float32Array(out)
}
// ---- small 3x4 matrices: three axes and a position ----
const mul = (a, b) => { const o = new Array(12); for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) o[c * 3 + r] = a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2] + (c === 3 ? a[9 + r] : 0); return o }
const T = (x, y, z) => [1, 0, 0, 0, 1, 0, 0, 0, 1, x, y, z], RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, s, 0, -s, c, 0, 0, 0] }, RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 1, 0, s, 0, c, 0, 0, 0] }, RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, -s, c, 0, 0, 0, 1, 0, 0, 0] }
const chain = (...m) => m.reduce(mul), pt = (m, x, y, z) => [m[0] * x + m[3] * y + m[6] * z + m[9], m[1] * x + m[4] * y + m[7] * z + m[10], m[2] * x + m[5] * y + m[8] * z + m[11]]
// pose: [lift, lean, twist, roll, hipL, hipR, kneeL, kneeR, footL, footR, armL, armR, outL, outR, elbowL, elbowR, headPitch, headYaw]
export const POSE = {
  run: p => { const s = Math.sin(p), c = Math.cos(p); return [Math.abs(c) * 1.5 - .4, -.24, s * .16, c * .04, .22 + .92 * s, .22 - .92 * s, -.22 - 1.35 * Math.max(0, c), -.22 - 1.35 * Math.max(0, -c), -.12 * s, .12 * s, -.95 * s, .95 * s, .22, .22, 1.35, 1.35, .16, 0] },
  back: () => [-.9, -.08, -.42, .12, .12, -.95, -.34, -1.65, .1, -.5, .75, -.55, 1.05, .5, .5, .7, -.1, .3],
  strike: () => [-.2, .16, .38, .1, .02, 1.02, -.16, -.12, 0, -.55, -.65, .8, 1.15, .75, .3, .4, -.12, -.15],
  sky: t => [Math.max(0, Math.sin(Math.min(1, t / .55) * Math.PI)) * 6 - .1, .1, 0, 0, t < .55 ? .5 : .05, t < .55 ? -.25 : -.03, t < .55 ? -1.1 : -.08, t < .55 ? -.7 : -.08, 0, 0, 2.75 + Math.sin(t * 6) * .07, 2.75 - Math.sin(t * 6) * .07, -.34, -.34, .1, .1, .42, 0],
  stand: t => [-.25 + Math.sin(t * 2) * .12, .02, Math.sin(t * .8) * .05, Math.sin(t * .8) * .025, .05, -.03, -.09, -.06, 0, 0, .12 + Math.sin(t * 2) * .02, .12, .24, .24, .42, .42, .38, Math.sin(t * .6) * .3] }
export const HIP = 22.6
export function skeleton(a, root) {
  const m = [], hip = chain(root, T(0, 0, HIP + a[0]), RZ(a[2] * -.5), RY(a[3])), chest = chain(hip, T(0, 0, 2.4), RX(a[1]), RZ(a[2] * 1.5)); m[0] = hip; m[1] = chest; m[2] = chain(chest, T(0, 0, 15), RZ(a[17]), RX(a[16]))
  for (const i of [0, 1]) { const s = i ? 1 : -1, u = chain(chest, T(s * 6.7, 0, 12.2), RY(-s * a[12 + i]), RX(a[10 + i])); m[3 + i * 2] = u; m[4 + i * 2] = chain(u, T(0, 0, -7), RX(a[14 + i])); const t = chain(hip, T(s * 2.8, 0, -.4), RX(a[4 + i])), k = chain(t, T(0, 0, -10), RX(a[6 + i])); m[7 + i * 3] = t; m[8 + i * 3] = k; m[9 + i * 3] = chain(k, T(0, 0, -10), RX(a[8 + i] - (a[4 + i] + a[6 + i]) * .55)) }
  return m
}
// the body again, as ten capsules: enough to cast a soft shadow on the field
export const capsules = (m, s) => [[1, [0, 0, 1], [0, 0, 11], 4.9], [2, [0, 0, 4], [0, 0, 6.5], 4], [3, [0, 0, 0], [0, 0, -7], 2], [4, [0, 0, 0], [0, 0, -7.5], 1.5], [5, [0, 0, 0], [0, 0, -7], 2], [6, [0, 0, 0], [0, 0, -7.5], 1.5], [7, [0, 0, 0], [0, 0, -10], 2.8], [8, [0, 0, 0], [0, 0, -11], 1.9], [10, [0, 0, 0], [0, 0, -10], 2.8], [11, [0, 0, 0], [0, 0, -11], 1.9]].map(([p, a, b, r]) => [pt(m[p], ...a), pt(m[p], ...b), r * s])
export { mul, T, RX, RY, RZ, pt, lerp, sm }

export const PVS = `#version 300 es
precision highp float;
layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 q;layout(location=3) in vec3 m;layout(location=4) in vec3 a;layout(location=5) in vec3 b;layout(location=6) in float i;
uniform mat4 M[${N}];uniform vec3 E,R,U,F;uniform vec4 V;uniform float X;
out vec3 w,vn,vm,c;out float f;
void main(){int k=int(i+.5);vec3 l=q+vec3(p.xy,p.z*2.-1.)*.485;w=(M[k]*vec4(l,1.)).xyz;mat3 r=mat3(M[k]);vn=normalize(r*n);vm=normalize(r*m);f=k==${BALL}?1.:0.;
c=mix(a,b,smoothstep(-.06,.06,X*1.3-.15-fract(sin(dot(q,vec3(12.9,78.2,37.7)))*4375.5)));
vec3 d=w-E;float z=dot(d,F);gl_Position=vec4(dot(d,R)*V.x+V.z*z,dot(d,U)*V.y+V.w*z,z*1.04545-40.909,z);}`
