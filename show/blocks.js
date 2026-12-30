// The opening: a field of thousands of blocks that rebuilds itself into each project.
// Everything is graphite and bone. The one thing that glows is the thing that was missing, and it always arrives last.
// A number 10 runs in and scores it. The ball is the missing thing on its way.
// Plain WebGL2, no library. Every block is a mass on a spring, moved here; the shader lights them and casts their shadows.
import { voxels, skeleton, capsules, POSE, PVS, N as PN, BALL, mul, T as shift, RX, RZ, lerp, sm } from './player.js'
const VS = `#version 300 es
precision highp float;precision highp int;
layout(location=0) in vec3 p;layout(location=1) in vec3 n;
uniform highp sampler2D H;uniform ivec2 G;uniform vec2 O;uniform vec3 E,R,U,F;uniform vec4 V;
out vec3 w;out vec3 vn;out vec2 uv;flat out vec4 c;flat out ivec2 id;
void main(){ivec2 g=ivec2(gl_InstanceID%G.x,gl_InstanceID/G.x);c=texelFetch(H,g,0);id=g;vec2 o=O+vec2(g);
w=vec3(o+p.xy*.465,mix(-3.,c.x,p.z));vn=n;uv=p.xy;
vec3 q=w-E;float d=dot(q,F);gl_Position=vec4(dot(q,R)*V.x+V.z*d,dot(q,U)*V.y+V.w*d,d*1.04545-40.909,d);}`
const FS = `#version 300 es
precision highp float;precision highp int;
uniform highp sampler2D H,B;uniform ivec2 G;uniform vec2 O;uniform vec3 E,P;uniform float N,Y,Z;
uniform vec4 J,Q,c0[10],c1[10];
// how much of the light at p is blocked by the player: distance from the light ray to each limb
float body(vec3 p,vec3 l){vec3 qq=Q.xyz-p;float al=max(dot(qq,l),0.);if(length(qq-l*al)>Q.w)return 1.;float s=1.;for(int i=0;i<10;i++){vec3 a=c0[i].xyz,d=c1[i].xyz-a,r=p-a;float dl=dot(d,l),dd=dot(d,d),rd=dot(r,d),rl=dot(r,l),k=max(dd-dl*dl,1e-4);float t=max((dl*rd-dd*rl)/k,0.),u=clamp((rd+dl*t)/dd,0.,1.);t=max(dot(a+d*u-p,l),0.);float g=length(p+l*t-a-d*u)-c0[i].w;s=min(s,smoothstep(-.35,.25+.16*t,g));}return s;}
in vec3 w;in vec3 vn;in vec2 uv;flat in vec4 c;flat in ivec2 id;out vec4 o;
const vec3 L=vec3(-.52,.47,.713),K=vec3(.62,-.62,.48);
float hh(vec2 a){ivec2 i=ivec2(floor(a-O+.5));if(any(lessThan(i,ivec2(0)))||any(greaterThanEqual(i,G)))return 0.;return texelFetch(H,i,0).x;}
void main(){
 vec3 n=normalize(vn);float top=step(.5,vn.z);
 // The sculpted form: slope of the surface the block belongs to, so curves shade like porcelain and not like steps
 vec2 sl=vec2(hh(w.xy+vec2(2,0))-hh(w.xy-vec2(2,0)),hh(w.xy+vec2(0,2))-hh(w.xy-vec2(0,2)))*.25;sl/=1.+length(sl)*.45;vec3 m=normalize(vec3(-sl,1.));
 // a small bevel, so each block catches the light along its edges
 vec2 e=smoothstep(.7,1.,abs(uv))*sign(uv);if(top>.5)n=normalize(m+vec3(e*.42,0.));else n=normalize(n+vec3(0,0,smoothstep(.4,0.,c.x-w.z)*.9));
 float s=1.,st=.85;vec3 q=w+vec3(0,0,.12)+n*.08;for(int i=1;i<=int(N);i++){float t=st*float(i);vec3 a=q+L*t*1.25;float gap=a.z-hh(a.xy);s=min(s,.5+gap*2./(1.+t*.16));if(s<=0.)break;}s=clamp(s,0.,1.);s*=s*(3.-2.*s);if(Q.w>0.&&s>0.)s*=mix(1.,body(w+n*.1,L),.94);
 vec4 b=texture(B,(w.xy-O+.5)/vec2(G));float ao=1./(1.+max(0.,b.x-w.z)*.5/Z);ao*=mix(.4,1.,top>.5?1.:smoothstep(-1.5,1.5,w.z-b.x+1.));
 vec3 v=normalize(E-w),hv=normalize(L+v),k=normalize(K+v);float rad=length((w.xy-vec2(0,-4.*Z))*vec2(.82,1.))/Z;
 float spot=mix(.16,1.,exp(-rad*rad*.00062));
 vec3 alb=mix(vec3(.019,.017,.029),vec3(.66,.60,.52),c.y*c.y*.6+c.y*.4);alb*=.88+.24*fract(sin(float(id.x*71+id.y*131))*437.5);
 float di=max(dot(n,L),0.);di=mix(di,di*di*1.2,.6)*s;float rm=max(dot(n,K),0.);
 vec3 red=vec3(1.,.062,.018);float fr=pow(1.-max(dot(n,v),0.),3.);
 vec3 col=alb*spot*(vec3(1.,.93,.84)*di*2.1+vec3(.26,.30,.72)*rm*.75*ao+vec3(.10,.10,.17)*ao);
 col+=spot*(vec3(1.,.92,.82)*pow(max(dot(n,hv),0.),34.)*s*(.05+.34*c.y)+vec3(.35,.42,1.)*(pow(max(dot(n,k),0.),18.)*(.085+.07*c.y)+fr*.07)*ao);
 // light that the missing piece throws on its neighbours
 col+=mix(red,vec3(1.,.21,.05),c.y)*(alb*3.+.035)*b.z*(top>.5?1.:1.7)*(1.-c.z);
 float pd=length(w-P)/Z;col+=(alb*2.2+.02)*vec3(1.,.88,.76)*Y*exp(-pd*pd*.0052)*(.3+.7*max(dot(n,normalize(P-w)),0.));
 {vec3 g=J.xyz-w;float d=length(g)/Z;col+=red*(alb*7.+.05)*J.w*exp(-d*.17)/(1.+d*.10)*(.25+.75*max(dot(n,g/(d*Z+.01)),0.));if(Q.w>0.){for(int i=7;i<10;i+=2){float k=length(w-c1[i].xyz)/Z;col*=1.-.55*exp(-k*k*.22);}}}
 // the missing piece itself: lit from inside, hotter where it faces you
 float core=pow(max(dot(n,v),0.),1.6);vec3 em=red*(top>.5?.42+.85*core:.16+.62*smoothstep(-1.,c.x,w.z))+vec3(1.,.42,.16)*(top>.5?.10*core+.55*pow(max(dot(n,hv),0.),22.)*s:.015)-vec3(0,0,0);col=mix(col,em,c.z);
 float far=smoothstep(142.,40.,length(w.xy*vec2(.78,1.))/Z);col*=mix(far*far,1.,c.z*.6);
 col=col/(1.+col*.22);col=pow(max(col,0.),vec3(1./2.2));vec3 bg=vec3(.043,.035,.067);o=vec4(max(col,bg*(1.-far)+bg*.5),1.);}`


const PFS = `#version 300 es
precision highp float;
uniform highp sampler2D H;uniform ivec2 G;uniform vec2 O;uniform vec3 E;uniform float Z;
uniform vec4 J,Q,c0[10],c1[10];
// how much of the light at p is blocked by the player: distance from the light ray to each limb
float body(vec3 p,vec3 l){vec3 qq=Q.xyz-p;float al=max(dot(qq,l),0.);if(length(qq-l*al)>Q.w)return 1.;float s=1.;for(int i=0;i<10;i++){vec3 a=c0[i].xyz,d=c1[i].xyz-a,r=p-a;float dl=dot(d,l),dd=dot(d,d),rd=dot(r,d),rl=dot(r,l),k=max(dd-dl*dl,1e-4);float t=max((dl*rd-dd*rl)/k,0.),u=clamp((rd+dl*t)/dd,0.,1.);t=max(dot(a+d*u-p,l),0.);float g=length(p+l*t-a-d*u)-c0[i].w;s=min(s,smoothstep(-.35,.25+.16*t,g));}return s;}
in vec3 w,vn,vm,c;in float f;out vec4 o;const vec3 L=vec3(-.52,.47,.713),K=vec3(.62,-.62,.48);
float hh(vec2 a){ivec2 i=ivec2(floor(a-O+.5));if(any(lessThan(i,ivec2(0)))||any(greaterThanEqual(i,G)))return 0.;return texelFetch(H,i,0).x;}
void main(){vec3 n=normalize(mix(vn,vm,.72)),v=normalize(E-w);float s=1.;for(int i=1;i<12;i++){vec3 a=w+n*.4+L*float(i)*1.6;s=min(s,.5+(a.z-hh(a.xy))*1.4);}s=clamp(s,0.,1.);if(f<.5)s*=mix(1.,body(w+vm*1.7+L*.8,L),.72);
float di=max(dot(n,L),0.)*s,rm=max(dot(n,K),0.),fr=pow(1.-max(dot(n,v),0.),3.);vec3 red=vec3(1.,.062,.018);
vec3 col=c*(vec3(1.,.93,.84)*di*2.9+vec3(.40,.46,.95)*rm*1.25+vec3(.34,.32,.38)*(.6+.4*n.z))+vec3(1.,.93,.85)*pow(max(dot(n,normalize(L+v)),0.),26.)*s*.22+vec3(.45,.55,1.)*fr*.16;
vec3 g=J.xyz-w;float d=length(g)/Z;col+=red*(c*3.4+.05)*J.w*exp(-d*.16)*(.3+.7*max(dot(n,g/(d*Z+.01)),0.))*(1.-f);
float core=pow(max(dot(n,v),0.),1.4);vec3 em=mix(red*(.55+1.1*core)+vec3(1.,.42,.16)*.16*core,vec3(1.,.62,.42)*(.5+.8*core),step(.7,c.g));col=mix(col,em,f);
col=col/(1.+col*.22);o=vec4(pow(max(col,0.),vec3(1./2.2)),1.);}`

// ---- shapes: u runs left to right, v bottom to top, about -1 to 1. Each returns [height, tone, glow] ----
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, seg = (u, v, a, b, c, d) => { const x = c - a, y = d - b, t = cl(((u - a) * x + (v - b) * y) / (x * x + y * y)); return Math.hypot(u - a - x * t, v - b - y * t) }
const box = (u, v, x, y, w, h, r = 0) => { const a = Math.abs(u - x) - w + r, b = Math.abs(v - y) - h + r; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r }
const rnd = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s) }
const dome = (d, r, h) => d < r ? h * Math.sqrt(1 - (d / r) ** 2) : 0
function sails(u, v) {
  const boats = [[-.62, -.5, .78, 0], [.02, -.62, 1.28, 0], [.72, -.42, .84, 1]]
  for (const [x, y, s, g] of [boats[1], boats[0], boats[2]]) {
    const a = (u - x) / s, b = (v - y) / s
    if (b > .1 && b < 1.22) { const t = (b - .1) / 1.12, w = .43 * (1 - t) ** .72; if (a > .025 && a < w + .02) { const q = (a - .02) / w; return [3 + 6.5 * Math.sin(Math.PI * cl(q * .85 + .08)) * (1 - t * .55), .95, g] } const j = .36 * (1 - t / .84) ** .85; if (t < .84 && a < -.025 && a > -j) { const q = -a / j; return [2.4 + 4.5 * Math.sin(Math.PI * cl(q * .85 + .08)) * (1 - t * .6), .7, g] } }
    if (b > -.07 && b < .055 && Math.abs(a) < .47 - (.055 - b) * 1.3) return [4.5, .5, g]
  }
  const e = 1 - Math.hypot(u * .78, (v + .62) * 1.7); return v < -.3 && e > 0 ? [(1.2 + 1.1 * Math.sin(u * 9 + v * 30)) * Math.min(1, e * 3), .13 * Math.min(1, e * 3), 0] : null
}
function people(u, v) {
  for (const [x, y, g] of [[0, -.52, 1], [-.72, -.52, 0], [.72, -.52, 0], [-.36, .34, 0], [.36, .34, 0]]) {
    const hd = Math.hypot(u - x, v - y - .3), a = Math.abs(u - x) / .31, b = (v - y + .4) / .46
    if (hd < .175) return [3.2 + dome(hd, .19, 6.5), .95, g]
    if (b > 0 && a < 1 && b < Math.sqrt(1 - a ** 2.6)) return [2.6 + 5 * Math.sqrt(Math.max(0, 1 - a * a)) * (1 - b * .45), .8, g]
  }
}
const NODES = [[0, .78, .25, 1], [-.52, .06, .2, 0], [.52, .06, .2, 0], [-.8, -.68, .155, 0], [-.27, -.68, .155, 0], [.27, -.68, .155, 0], [.8, -.68, .155, 0]]
function family(u, v) {
  for (const [x, y, r, g] of NODES) { const d = Math.hypot(u - x, v - y); if (d < r) return [2.6 + dome(d, r * 1.04, r * 34), .95, g] }
  let d = 9; for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) { const A = NODES[a], B = NODES[b], m = (A[1] + B[1]) / 2 - .02; d = Math.min(d, seg(u, v, A[0], A[1], A[0], m), seg(u, v, A[0], m, B[0], m), seg(u, v, B[0], m, B[0], B[1])) }
  return d < .03 ? [2.3, .45, 0] : null
}
const DARK = new Set([3, 8, 9, 13, 19, 20, 26, 29, 34, 37, 38, 44])
function city(u, v) {
  const s = .285, i = Math.floor((u + 1) / s), j = Math.floor((v + 1) / s); if (i < 0 || j < 0 || i > 6 || j > 6) return null
  const a = (u + 1) / s - i, b = (v + 1) / s - j, k = i + j * 7; if (a < .1 || b < .1 || a > .9 || b > .9) return [.5, .05, 0]
  const g = DARK.has(k), h = 2 + 12 * rnd(i * 3 + 1, j) ** 1.6 * (1.2 - .2 * Math.hypot(i - 3, j - 3)); return [h, .55 + .35 * rnd(j, i), g ? 1 : 0]
}
function page(u, v) {
  if (box(u, v, 0, 0, .72, 1, .05) > 0 || u + v > 1.5) return null; if (u + v > 1.28) return [5.2, .75, 0]
  const y = (.72 - v) / .155, r = Math.floor(y), f = y - r, end = [.05, .5, .34, .52, .5, .5, .42, .52, .5, .12, .5][r]
  if (r === 5 && Math.abs(v - (.72 - 5.3 * .155)) < .085 && u > -.52 && u < .52) return [8.5, 1, 1]
  if (r >= 0 && r < 11 && f < .5 && u > -.52 && u < end) return [1.2, .12, 0]
  return [3.4, .95, 0]
}
const DAYS = 21, BAL = Array.from({ length: DAYS }, (_, d) => d > 18 ? 0 : (1 - (d / 18.6) ** 1.25) * .93 + .05 + .07 * (rnd(d, 4) - .5) * (d < 17 ? 1 : 0))
function month(u, v) {
  const x = (u + 1.05) / 2.1 * DAYS, d = Math.floor(x), f = x - d; if (d < 0 || d >= DAYS || v < -.88) return null
  if (d === 19) return f > .1 && v < .92 ? [9, 1, 1] : null; if (f < .24) return null
  const top = -.86 + 1.75 * BAL[d]; return d < 19 && v < top ? [3 + 3.6 * BAL[d], .55 + .4 * BAL[d], 0] : v < -.8 ? [1.4, .25, 0] : null
}
function capsule(u, v) { const c = Math.cos(.62), s = Math.sin(.62), a = u * c + v * s, b = -u * s + v * c, d = Math.max(Math.abs(a) - .63, 0), r = Math.hypot(d, b); if (r > .37 || Math.abs(a) < .022) return null; return [dome(r, .378, 13.5) + .8, .97, a > 0 ? 1 : 0] }
export const SCENES = [
  { name: 'Silence', line: '76 floods nobody reported', href: '#silence', f: null },
  { name: 'First Night', line: 'The dose nobody could read', href: '#night', f: capsule },
  { name: 'Vela', line: 'The subscription you forgot', href: '#vela', f: sails },
  { name: 'Kusi', line: 'The day the money runs out', href: '#kusi', f: month },
  { name: 'ClaimGuard', line: 'The one number a claim needs', href: '#claims', f: page },
  { name: 'Urithi', line: 'What a relative left behind', href: '#urithi', f: family },
  { name: 'Hollow Twin', line: 'Twelve blocks without power', href: '#hollow', f: city },
  { name: 'Summer 2027', line: 'The intern your team is missing', href: '#contact', f: people }]

export function mount(cv, { calm = false, onscene = () => {}, data = 'show/floods.json' } = {}) {
  const gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x }, pr = gl.createProgram()
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr)
  const un = {}; for (const k of 'H B G O E R U F V P N Y Z J Q c0 c1'.split(' ')) un[k] = gl.getUniformLocation(pr, k)
  // one block: a top and four sides
  const vb = [], quad = (n, a, b, c, d) => { for (const p of [a, b, c, a, c, d]) vb.push(...p, ...n) }
  quad([0, 0, 1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]); quad([0, -1, 0], [-1, -1, 0], [1, -1, 0], [1, -1, 1], [-1, -1, 1]); quad([0, 1, 0], [1, 1, 0], [-1, 1, 0], [-1, 1, 1], [1, 1, 1]); quad([1, 0, 0], [1, -1, 0], [1, 1, 0], [1, 1, 1], [1, -1, 1]); quad([-1, 0, 0], [-1, 1, 0], [-1, -1, 0], [-1, -1, 1], [-1, 1, 1])
  const cube = gl.createBuffer(), corners = () => { gl.bindBuffer(gl.ARRAY_BUFFER, cube); for (const i of [0, 1]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12) } }, va = gl.createVertexArray(), vp = gl.createVertexArray()
  // a cube with a floor, for the player: from low angles you can see under him
  quad([0, 0, -1], [-1, 1, 0], [1, 1, 0], [1, -1, 0], [-1, -1, 0]); gl.bindBuffer(gl.ARRAY_BUFFER, cube); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vb), gl.STATIC_DRAW)
  const p2 = gl.createProgram(), pu = {}, vox = voxels(), VN = vox.length / 13; gl.attachShader(p2, sh(gl.VERTEX_SHADER, PVS)); gl.attachShader(p2, sh(gl.FRAGMENT_SHADER, PFS)); gl.linkProgram(p2); if (!gl.getProgramParameter(p2, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p2)); for (const k of 'H G O E R U F V Z J Q c0 c1 M X'.split(' ')) pu[k] = gl.getUniformLocation(p2, k)
  gl.bindVertexArray(vp); corners(); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, vox, gl.STATIC_DRAW); for (let i = 0; i < 5; i++) { const l = i + 2; gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, l === 6 ? 1 : 3, gl.FLOAT, false, 52, i * 12); gl.vertexAttribDivisor(l, 1) }
  gl.bindVertexArray(va); corners()
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.clearColor(.0431, .0353, .0667, 1); gl.uniform1i(un.H, 0); gl.uniform1i(un.B, 1)
  const tex = (u, f) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, f], [gl.TEXTURE_MAG_FILTER, f], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v) }; tex(0, gl.NEAREST); tex(1, gl.LINEAR)
  let K = 1, D = 165, W = 0, Hh = 0, C = 0, R = 0, n = 0, ox = 0, oy = 0, Fr = 40, small = false, q = 1, fx, fy, sx, sy, fpx, px, buf, h, vel, tone, glow, tg, nx, dl, bC, bR, bb, b2, floods = null, cur = 0, t0 = 0, clock = 0, on = false, vis = true, raf = 0, last = 0, slow = 0, quick = 0, tries = 0, cost = 0, fps = 60, cam = { a: -.3, b: .66 }, aim = { x: 0, y: 0 }, ptr = null, lit = 0, rings = [], held = false, since = 0, P = [0, 0, 6], frames = 0, dg, gc = [0, 0, 5], act = null, ball = null, hit = -1, path = null, kit = 0, kitX = 0, S
  const basis = (a, b) => { const E = [Math.sin(a) * Math.cos(b) * D, -Math.sin(b) * D, Math.cos(a) * Math.cos(b) * D], F = E.map(x => -x / D), l = Math.hypot(F[2], F[0]), r = [-F[2] / l, 0, F[0] / l], u = [r[1] * F[2] - r[2] * F[1], r[2] * F[0] - r[0] * F[2], r[0] * F[1] - r[1] * F[0]]; return { E, F, r, u } }
  const ray = (k, X, Y, z = 0) => { const a = (X - sx) / fx, b = (Y - sy) / fy, d = k.F.map((f, i) => f + k.r[i] * a + k.u[i] * b), t = (z - k.E[2]) / d[2]; return t > 0 && t < 900 ? [k.E[0] + d[0] * t, k.E[1] + d[1] * t] : null }
  function size() {
    const r = cv.getBoundingClientRect(); if (!r.width || Math.abs(r.width - W) < 1 && Math.abs(r.height - Hh) < 90 && small) return; if (r.width === W && r.height === Hh) return; W = r.width; Hh = r.height; small = W < 821; res()
    Fr = small ? 40 : 56; K = Fr / 40; D = 165 * K; gl.uniform1f(un.Z, K); const at = cv.dataset, cx = small ? .5 : W < 1200 ? .74 : .728, cyy = small ? Math.min(.4, (W < 500 ? 178 : 192) / Hh) : .455, rad = small ? Math.min(W * .36, 158) : Math.min(W * (W < 1200 ? .2 : .232), Hh * .375); fpx = D * rad / Fr; fx = 2 * fpx / W; fy = 2 * fpx / Hh; sx = cx * 2 - 1; sy = 1 - cyy * 2
    const k = basis(cam.a, cam.b); let x0 = 0, x1 = 0, y0 = 0, y1 = 0; for (const X of [-1.03, 1.03]) for (const Y of [-1.03, 1.03]) { const p = ray(k, X, Y) || [X * 130 * K, 110 * K]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]) }
    x0 = Math.floor(Math.max(x0 - 6, -122 * K)); x1 = Math.ceil(Math.min(x1 + 6, (small ? 175 : 92) * K)); y0 = Math.floor(Math.max(y0 - 6, -112 * K)); y1 = Math.ceil(Math.min(y1 + 4, (small ? 175 : 88) * K)); C = x1 - x0; R = y1 - y0; n = C * R; ox = x0; oy = y0
    buf = new Float32Array(n * 4); h = new Float32Array(n); vel = new Float32Array(n); tone = new Float32Array(n); glow = new Float32Array(n); tg = new Float32Array(n * 3); nx = new Float32Array(n * 3); dl = new Float32Array(n); dg = new Float32Array(n); S = small ? [-31, -40] : [-41, -37]; bC = Math.ceil(C / 4); bR = Math.ceil(R / 4); bb = new Float32Array(bC * bR * 4); b2 = new Float32Array(bC * bR * 4)
    gl.uniform2i(un.G, C, R); gl.uniform2f(un.O, ox, oy); shape(cur, nx); tg.set(nx); if (frames) { h.set(nx.subarray(0, 0)); for (let i = 0; i < n; i++) { h[i] = tg[i * 3]; tone[i] = tg[i * 3 + 1]; glow[i] = tg[i * 3 + 2] } } else if (calm) jump(); else { tg.fill(0); go(cur, true) } place(); if (calm || held) draw()
  }
  const res = () => { px = Math.min(devicePixelRatio || 1, small ? 1.75 : 1.5) * q; cv.width = Math.round(W * px); cv.height = Math.round(Hh * px); gl.viewport(0, 0, cv.width, cv.height) }
  function shape(i, out) {
    out.fill(0); const s = SCENES[i]
    if (!s.f) { if (!floods) return; for (const [x, y, a, b, c] of land()) { const k = (y - oy) * C + x - ox; if (x < ox || y < oy || x >= ox + C || y >= oy + R) continue; out[k * 3] = a * K; out[k * 3 + 1] = b; out[k * 3 + 2] = c } return }
    const m = Math.ceil(Fr * 1.2); for (let y = Math.max(oy, -m); y < Math.min(oy + R, m); y++) for (let x = Math.max(ox, -m); x < Math.min(ox + C, m); x++) { const r = s.f(x / Fr, y / Fr); if (r) { const k = ((y - oy) * C + x - ox) * 3; out[k] = r[0] * K; out[k + 1] = r[1]; out[k + 2] = r[2] } }
  }
  let landed = {}; function land() {
    if (landed[Fr]) return landed[Fr]; const S = Math.round(Fr * 2.3), c = Object.assign(document.createElement('canvas'), { width: S, height: S }), g = c.getContext('2d', { willReadFrequently: true }), X = p => ((p[0] + 74.27) * .758 * 2290 + 10) / 1000 * S, Y = p => (40.925 - p[1]) * 2290 / 1000 * S; g.fillStyle = '#fff'
    for (const p of floods.land) { g.beginPath(); p.forEach((a, i) => i ? g.lineTo(X(a), Y(a)) : g.moveTo(X(a), Y(a))); g.fill() } const d = g.getImageData(0, 0, S, S).data, m = new Map, hf = S / 2, key = (x, y) => x + ',' + y
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > 120) m.set(key(x, y), [Math.round(x - hf), Math.round(hf - y), 2 + 1.3 * rnd(x, y) ** 3, .52 + .16 * rnd(y, x), 0])
    // Each flood gets a block of its own: the nearest free one to its sensor
    const used = new Set; for (const f of [...floods.floods].sort((a, b) => b[2] - a[2])) { const x = Math.floor(X(f)), y = Math.floor(Y(f)); let best, bd = 1e9; for (let r = 0; r < 9 && !best; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const k = key(x + i, y + j), e = i * i + j * j; if (!used.has(k) && e < bd) { bd = e; best = [x + i, y + j] } } const k = key(...best); used.add(k); m.set(k, [Math.round(best[0] - hf), Math.round(hf - best[1]), f[2] ? 11.5 : 4.4, 1, f[2] ? 1 : 0]) }
    return landed[Fr] = [...m.values()]
  }
  function go(i, first) {
    for (let k = 0; k < n; k++) { tg[k * 3] = first ? 0 : h[k]; tg[k * 3 + 1] = first ? 0 : tone[k]; tg[k * 3 + 2] = first ? 0 : glow[k] } const was = gc; cur = i; shape(i, nx); t0 = clock; since = 0; onscene(i); aimAt(); play(was, first)
    const a = i * 2.4 + .6, cx = Math.cos(a) * 70 * K, cy = Math.sin(a) * 60 * K; let mn = 1e9; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const d = Math.hypot(x + ox - cx, y + oy - cy); dl[y * C + x] = d; if (d < mn) mn = d } for (let k = 0; k < n; k++) dl[k] = (dl[k] - mn) * .0082 / K
    if (calm) { jump(); draw() }
  }
  function jump() { t0 = clock - 9; hit = clock - 9; if (ball) { ball.m = 'in'; ball.s = 0; ball.p = [...gc]; act.x = S[0] * K; act.y = S[1] * K; act.hd = Math.PI + .35; act.a = POSE.sky(2); act.z = 1.5 * K } for (let i = 0; i < n; i++) { h[i] = nx[i * 3]; tone[i] = nx[i * 3 + 1]; glow[i] = nx[i * 3 + 2]; vel[i] = 0 } }
  // Where the missing piece goes, and how far each of its blocks is from the ball that lands there
  function aimAt() { let a = 0, b = 0, m = 0, z = 0; for (let k = 0; k < n; k++) if (nx[k * 3 + 2]) { a += k % C + ox; b += Math.floor(k / C) + oy; z = Math.max(z, nx[k * 3]); m++ } if (!m) return; gc = [a / m, b / m, z * .6]; for (let k = 0; k < n; k++) dg[k] = Math.hypot(k % C + ox - gc[0], Math.floor(k / C) + oy - gc[1]) * .013 / K }
  const SZ = .585, pos = q => [S[0] * K + q[0] * K, S[1] * K + q[1] * K]
  function place() { if (act) return; act = { x: S[0] * K, y: S[1] * K, z: 1, hd: .9, ph: 0, a: POSE.stand(0), body: null }; ball = { m: 'in', p: [...gc], r: shift(0, 0, 0), s: 0 } }
  // One goal: collect the ball, dribble round, strike, celebrate. Times are seconds after the shape begins to change.
  function play(was, first) {
    place(); hit = -1; const e = small ? .62 : 1, here = first ? pos(small ? [-58, 3] : [4, -46]) : [act.x, act.y]; if (first) { act.x = here[0]; act.y = here[1] }
    const pts = first && small ? [here, pos([-34, -7]), pos([-14, -9]), pos([0, 0])] : first ? [here, pos([-2 * e, -24]), pos([-4 * e, -9]), pos([0, 0])] : [here, pos([13 * e, -10 * e]), pos([7 * e, -18 * e]), pos([-5 * e, -13 * e]), pos([0, 0])], c = []
    for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], d = pts[i + 1], f = pts[Math.min(pts.length - 1, i + 2)]; for (let j = 0; j < 14; j++) { const t = j / 14, q = k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - f[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + f[k]) * t * t * t); c.push([q(0), q(1)]) } } c.push(pts.at(-1))
    const L = [0]; for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const len = L.at(-1), go = first ? .1 : .25, run = len / K / 37
    path = { c, L, len, go, kick: go + run + .02, meet: first ? 0 : Math.min(.95, go + run * .55) }; path.end = path.kick + .3; path.goal = path.end + .4
    if (first) ball = { m: 'feet', p: [here[0], here[1] + 5 * K, 3 * K], r: shift(0, 0, 0), s: 1 }; else { const p = ball.m === 'in' ? [was[0], was[1], was[2] + 3 * K] : [...ball.p]; ball.from = p; ball.m = 'loose' }
  }
  const along = d => { const { c, L } = path; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const t = Math.min(1, Math.max(0, (d - L[i - 1]) / (L[i] - L[i - 1] || 1))); return [lerp(c[i - 1][0], c[i][0], t), lerp(c[i - 1][1], c[i][1], t), Math.atan2(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])] }
  const ground = (x, y) => { const i = Math.round(x - ox), j = Math.round(y - oy); return i < 0 || j < 0 || i >= C || j >= R || !frames ? 1 : buf[(j * C + i) * 4] }, turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k
  const push = (x, y, r, f) => { for (let j = Math.max(0, Math.floor(y - r - oy)); j <= Math.min(R - 1, y + r - oy); j++) for (let i = Math.max(0, Math.floor(x - r - ox)); i <= Math.min(C - 1, x + r - ox); i++) { const d = (i + ox - x) ** 2 + (j + oy - y) ** 2; if (d < r * r) vel[j * C + i] += f * (1 - d / r / r) } }
  function footballer(dt) {
    const e = clock - t0, d = path, at = clamp01((e - d.go) / (d.kick - d.go - .02)) * d.len, moving = e > d.go && e < d.kick, toGoal = Math.atan2(gc[0] - S[0] * K, gc[1] - S[1] * K); let want, k = 13, face = Math.PI + .35
    if (e <= d.go) want = POSE.stand(clock)
    else if (moving) { const q = along(at); act.x = q[0]; act.y = q[1]; act.ph += dt * 37 / 24 * 6.28 * .92; want = POSE.run(act.ph); const left = d.kick - e; act.hd = turn(act.hd, left < .16 ? toGoal : q[2], Math.min(1, dt * 13)); if (left < .13) { want = POSE.back(); k = 20 } if (Math.floor(act.ph / Math.PI) !== act.f) { act.f = Math.floor(act.ph / Math.PI); push(act.x, act.y, 3.2 * K, -26 * K) } }
    else if (e < d.end + .3) { const back = e < d.kick + .14; want = back ? POSE.back() : POSE.strike(); k = back ? 24 : 34; act.hd = turn(act.hd, toGoal, Math.min(1, dt * 16)) }
    else if (hit > 0 && clock - hit > .12 && clock - hit < 3.1) { want = POSE.sky(clock - hit - .12); k = 12; act.hd = turn(act.hd, face, Math.min(1, dt * 4.5)) }
    else { want = POSE.stand(clock); k = 6; if (hit > 0) { act.hd = turn(act.hd, face, dt * 4); want[17] += aim.x * .7; want[16] += aim.y * .3 } }
    if (act.hop > 0) { act.hop -= dt; want[0] += Math.sin(Math.max(0, act.hop) / .5 * Math.PI) * 9; want[10] = want[11] = 2.5; want[12] = want[13] = -.6 }
    const m = 1 - Math.exp(-dt * k); for (let i = 0; i < want.length; i++) act.a[i] += (want[i] - act.a[i]) * m; act.z += (Math.max(ground(act.x - 2, act.y), ground(act.x + 2, act.y)) - act.z) * Math.min(1, dt * 14); kitX += (kit - kitX) * Math.min(1, dt * 3.2)
    // the ball
    const b = ball, old = [...b.p], fx = Math.sin(act.hd), fy = Math.cos(act.hd), touch = 5.2 + 2.6 * Math.abs(Math.sin(act.ph * .5)), feet = [act.x + fx * touch * K, act.y + fy * touch * K]
    if (b.m === 'loose') { const t = clamp01((e - .05) / (d.meet - .05)), q = along(clamp01((d.meet - d.go) / (d.kick - d.go)) * d.len), X = q[0] + Math.sin(q[2]) * 6 * K, Y = q[1] + Math.cos(q[2]) * 6 * K; b.s = Math.min(1, b.s + dt * 6); b.p = [lerp(b.from[0], X, t), lerp(b.from[1], Y, t), lerp(b.from[2], 3 * K, t * t) + Math.sin(t * Math.PI) * 9 * K]; if (t >= 1) b.m = 'feet' }
    if (b.m === 'feet') { const c = Math.min(1, dt * 22); b.s = 1; b.p[0] += (feet[0] - b.p[0]) * c; b.p[1] += (feet[1] - b.p[1]) * c; b.p[2] += (ground(b.p[0], b.p[1]) + 2.1 * K - b.p[2]) * Math.min(1, dt * 18); push(b.p[0], b.p[1], 3 * K, -130 * K * dt); if (e >= d.end - .1) { b.m = 'shot'; b.from = [...b.p]; b.t = 0; push(b.p[0], b.p[1], 6 * K, 32 * K) } }
    if (b.m === 'shot') { b.t += dt / .42; const t = Math.min(1, b.t), nx1 = -(gc[1] - b.from[1]), ny1 = gc[0] - b.from[0], bend = Math.sin(t * Math.PI) * -.16; b.p = [lerp(b.from[0], gc[0], t) + nx1 * bend, lerp(b.from[1], gc[1], t) + ny1 * bend, lerp(b.from[2], gc[2], t) + Math.sin(t * Math.PI) * 11 * K]; if (t >= 1) { b.m = 'in'; hit = clock; rings.push({ x: gc[0], y: gc[1], t: 0, a: .75 }) } }
    if (b.m === 'in') b.s = Math.max(0, b.s - dt * 7)
    const vx = b.p[0] - old[0], vy = b.p[1] - old[1], v = Math.hypot(vx, vy); if (v > .001 && b.m !== 'in') { const h = Math.atan2(vx, vy); b.r = mul(mul(mul(RZ(-h), RX(-v / (2.1 * K))), RZ(h)), b.r) }
  }
  const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x
  function step(dt) {
    clock += dt; since += dt; const el = clock - t0, T = clock * .55, e1 = 1 - Math.exp(-dt * 7), e2 = 1 - Math.exp(-dt * 8), damp = Math.exp(-dt * 10.5)
    for (let i = 0, k = 0; i < n; i++, k += 3) {
      const a = el - dl[i], g = nx[k + 2], ok = g ? hit > 0 && clock - hit > dg[i] : a > 0, s = ok ? nx : tg; let th = s[k], tt = s[k + 1], tl = s[k + 2]; if (!ok && a > 0) { th = -1.2; tt = tl = 0 }
      let f = (th - h[i]) * 92; if (a > -.1 && a < .16) f += 210; if (g && ok && clock - hit - dg[i] < .1) f += 420; vel[i] = (vel[i] + f * dt) * damp; h[i] += vel[i] * dt; tone[i] += (tt - tone[i]) * e1; glow[i] += (tl - glow[i]) * e2
    }
    if (ptr) { const [X, Y] = ptr, r = 9 * K; for (let y = Math.max(0, Math.floor(Y - r - oy)); y < Math.min(R, Y + r - oy); y++) for (let x = Math.max(0, Math.floor(X - r - ox)); x < Math.min(C, X + r - ox); x++) { const d = (x + ox - X) ** 2 + (y + oy - Y) ** 2; vel[y * C + x] += 560 * Math.exp(-d / 17 / K / K) * dt } }
    for (const r of rings) { r.t += dt; const rad = r.t * 62 * K, amp = 620 * (r.a || 1) * Math.exp(-r.t * 1.9) * dt; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const d = Math.hypot(x + ox - r.x, y + oy - r.y) - rad; if (d > -4 && d < 4) vel[y * C + x] += amp * (1 - Math.abs(d) / 4) } } rings = rings.filter(r => r.t < 2)
    cam.a += ((-.3 + aim.x * .17 + Math.sin(clock * .23) * .035) - cam.a) * Math.min(1, dt * 2.6); cam.b += ((.66 + aim.y * .1 + Math.cos(clock * .19) * .02) - cam.b) * Math.min(1, dt * 2.6); lit += ((ptr ? 1 : 0) - lit) * Math.min(1, dt * 5); if (ptr) { P[0] += (ptr[0] - P[0]) * Math.min(1, dt * 14); P[1] += (ptr[1] - P[1]) * Math.min(1, dt * 14) }
    footballer(dt)
  }
  function draw() {
    const T = clock * .55, ca = new Float32Array(C), sa = new Float32Array(C), c3 = new Float32Array(C); for (let x = 0; x < C; x++) { const a = (x + ox) * .085 / K + T; ca[x] = Math.cos(a); sa[x] = Math.sin(a); c3[x] = Math.sin((x + ox) * .043 / K - T * .7) }
    bb.fill(0); for (let y = 0, i = 0; y < R; y++) { const b = (y + oy) * .11 / K, cb = Math.cos(b), sb = Math.sin(b), d3 = Math.cos((y + oy) * .06 / K + T * .5), by = (y >> 2) * bC; for (let x = 0; x < C; x++, i++) { const w = 1 - Math.min(1, tone[i] * 3), z = h[i] + K * (.9 + .8 * (sa[x] * cb + ca[x] * sb) + 1.1 * c3[x] * d3) * w, j = i * 4, k = (by + (x >> 2)) * 4; buf[j] = z; buf[j + 1] = tone[i]; buf[j + 2] = glow[i]; bb[k] += z / 16; bb[k + 2] += glow[i] * (cur ? 1 : 2.4) * (.8 + .05 * z / K) / 16 } }
    // spread height and glow a little: that is the soft shading in corners and the red light around the missing piece
    for (let p = 0; p < 4; p++) { for (const [a, b, dx, dy] of [[bb, b2, 1, 0], [b2, bb, 0, 1]]) for (let y = 0; y < bR; y++) for (let x = 0; x < bC; x++) { const k = (y * bC + x) * 4, l = (Math.max(0, y - dy) * bC + Math.max(0, x - dx)) * 4, r = (Math.min(bR - 1, y + dy) * bC + Math.min(bC - 1, x + dx)) * 4; b[k] = a[k] * .5 + (a[l] + a[r]) * .25; b[k + 2] = a[k + 2] * .4 + (a[l + 2] + a[r + 2]) * .3 } }
    gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, C, R, 0, gl.RGBA, gl.FLOAT, buf); gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, bC, bR, 0, gl.RGBA, gl.FLOAT, bb)
    const k = basis(cam.a, cam.b); gl.uniform3fv(un.E, k.E); gl.uniform3fv(un.R, k.r); gl.uniform3fv(un.U, k.u); gl.uniform3fv(un.F, k.F); gl.uniform4f(un.V, fx, fy, sx, sy); gl.uniform3f(un.P, P[0], P[1], 9 * K); gl.uniform1f(un.Y, lit * .9); gl.uniform1f(un.N, small ? 11 : 15)
    const s = SZ * K, hd = act.hd, root = [Math.cos(hd) * s, -Math.sin(hd) * s, 0, Math.sin(hd) * s, Math.cos(hd) * s, 0, 0, .42 * s, s, act.x, act.y, act.z], bones = skeleton(act.a, root), bs = Math.max(.001, ball.s) * s, br = ball.r, caps = capsules(bones, s), c0 = new Float32Array(40), c1 = new Float32Array(40), M = new Float32Array(PN * 16)
    caps.forEach(([a, b, q], i) => { c0.set([...a, q], i * 4); c1.set([...b, q], i * 4) }); bones.push([...br.slice(0, 9).map(x => x * bs), ...ball.p]); bones.forEach((m, i) => { for (let c = 0; c < 4; c++) { M.set(m.slice(c * 3, c * 3 + 3), i * 16 + c * 4); M[i * 16 + c * 4 + 3] = c === 3 ? 1 : 0 } })
    const J = [...ball.p, ball.s * 1.1], Q = [act.x, act.y + 6 * K, act.z + 14 * K, 20 * K], put = u => { gl.uniform4fv(u.J, J); gl.uniform4fv(u.Q, Q); gl.uniform4fv(u.c0, c0); gl.uniform4fv(u.c1, c1) }; put(un)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, n)
    gl.useProgram(p2); gl.bindVertexArray(vp); gl.uniform1i(pu.H, 0); gl.uniform2i(pu.G, C, R); gl.uniform2f(pu.O, ox, oy); gl.uniform1f(pu.Z, K); gl.uniform3fv(pu.E, k.E); gl.uniform3fv(pu.R, k.r); gl.uniform3fv(pu.U, k.u); gl.uniform3fv(pu.F, k.F); gl.uniform4f(pu.V, fx, fy, sx, sy); gl.uniformMatrix4fv(pu.M, false, M); gl.uniform1f(pu.X, kitX); put(pu); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, VN); gl.bindVertexArray(va); gl.useProgram(pr); frames++
  }
  const STAY = 8.4; function loop(m) {
    raf = 0; if (!on || !vis && !api.watch || held || calm) return; const dt = Math.min(.034, (m - last) / 1000 || .016), real = m - last; last = m; const z = performance.now(); step(dt); cost += (performance.now() - z - cost) * .05; if (vis) draw(); else api.watch(); fps += (1000 / Math.max(1, real) - fps) * .05; api.progress = Math.min(1, since / STAY); api.tick?.(api.progress)
    if (since > STAY && !document.hidden) go((cur + 1) % SCENES.length)
    // if this computer finds it heavy, draw fewer pixels rather than drop frames
    if (vis && clock > 1.5 && real < 200) { if (real > 23) { quick = 0; if (++slow > 26 && q > .6) { q = Math.max(.6, q * .82); slow = 0; tries++; res() } } else { slow = Math.max(0, slow - .3); if (real < 15 && ++quick > 420 && q < 1 && tries < 5) { q = Math.min(1, q * 1.2); quick = 0; res() } } }
    raf = requestAnimationFrame(loop)
  }
  const run = () => { if (!raf && on && (vis || api.watch) && !held && !calm) { last = performance.now(); raf = requestAnimationFrame(loop) } }
  const where = e => { const r = cv.getBoundingClientRect(), X = (e.clientX - r.x) / r.width * 2 - 1, Y = 1 - (e.clientY - r.y) / r.height * 2; return { X, Y, p: ray(basis(cam.a, cam.b), X, Y, 3) } }
  const area = cv.parentElement, over = w => { if (!act) return false; const k = basis(cam.a, cam.b), q = [act.x, act.y + 5 * K, act.z + 12 * K].map((v, i) => v - k.E[i]), dot = v => q[0] * v[0] + q[1] * v[1] + q[2] * v[2], d = dot(k.F), X = dot(k.r) / d * fx + sx, Y = dot(k.u) / d * fy + sy; return Math.abs(w.X - X) * W / 2 < 9 * K * fpx / d && Math.abs(w.Y - Y) * Hh / 2 < 15 * K * fpx / d }
  if (!calm) {
    area.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const w = where(e); aim.x = w.X; aim.y = w.Y; ptr = w.p; cv.style.cursor = area.style.cursor = over(w) ? 'pointer' : '' }); area.addEventListener('pointerleave', () => { ptr = null; aim.x = aim.y = 0 })
    area.addEventListener('pointerdown', e => { if (e.target.closest('a,button')) return; const w = where(e); if (over(w)) return api.kit(); if (w.p) rings.push({ x: w.p[0], y: w.p[1], t: 0 }) })
  }
  // Height as a flat picture, one pixel for each block
  const picture = c => { if (!n) return; if (c.width !== C || c.height !== R) { c.width = C; c.height = R } const g = c.getContext('2d'), d = g.createImageData(C, R), a = d.data; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const i = (R - 1 - y) * C + x, k = (y * C + x) * 4, v = Math.min(1, Math.max(0, (h[i] - .2 * K) / (12 * K))) ** .55, q = Math.min(1, glow[i]), l = Math.min(1, Math.abs(vel[i]) * .012); a[k] = 11 + (30 * v + 205 * v * v * v) * (1 - q) + 244 * q + 40 * l; a[k + 1] = 9 + (150 * v + 85 * v * v) * (1 - q) + 65 * q + 110 * l; a[k + 2] = 17 + (235 * v - 20 * v * v) * (1 - q) + 29 * q + 200 * l; a[k + 3] = 255 } g.putImageData(d, 0, 0) }
  const api = { picture, watch: null, look: f => { api.watch = f; if (calm) f?.(); run() }, poke: (u, v) => push(ox + u * C, oy + (1 - v) * R, 11 * K, 26 * K), get load() { return { n, cost, fps } }, kit: () => { kit = kit ? 0 : 1; api.onkit?.(kit); if (calm || held) { kitX = kit; draw() } else act.hop = .5; return kit }, cost: () => { const a = performance.now(); for (let i = 0; i < 30; i++) step(.008); const m = performance.now(); for (let i = 0; i < 10; i++) draw(); return [(m - a) / 30, (performance.now() - m) / 10].map(x => +x.toFixed(2)) }, go: i => { if (n) { go(i); held && jump(); held && draw(); run() } else cur = i }, hold: x => { held = x; if (!x) run() }, get held() { return held }, get scene() { return cur }, get info() { return { blocks: n, C, R, q, px, frames, since, floods: !!floods } }, progress: 0, still: i => { go(i); jump(); draw() } }
  new ResizeObserver(size).observe(cv); new IntersectionObserver(([e]) => { vis = e.isIntersecting; run() }).observe(cv); document.addEventListener('visibilitychange', () => { last = performance.now(); run() })
  cv.addEventListener('webglcontextlost', () => { on = false; cv.style.opacity = 0 })
  fetch(data).then(r => r.json()).then(d => { floods = d }).catch(() => { cur = 1 }).finally(() => { size(); if (n && frames === 0 && !calm) go(cur, true); if (calm) { go(cur); } on = true; cv.classList.add('on'); run() })
  return api
}
