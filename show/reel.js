// The seven-letter reel. Plain WebGL2, no libraries.
// Each letter of the name is a window onto a project. Scrolling flies through the first letter,
// and every project hands over to the next with something taken from the project itself.
import { GLYPHS } from './glyphs.js'
import { createWorld } from './world.js'

const FILMS = [
  { id: 'kusi', focus: .34 },
  { id: 'vela', focus: .5 },
  { id: 'night', focus: .42 },
  { id: 'urithi', focus: .34 },
  { id: 'silence', focus: .66, live: true },
  { id: 'hollow', focus: .62 },
  { id: 'claim', focus: .3 },
]
const WORD = 'SANDEEP'
const N = FILMS.length
const TAU = Math.PI * 2
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }

const COMMON = `#version 300 es
precision highp float;
uniform vec2 res; uniform float p, time; uniform int mode;
float hash(vec2 q){ q=fract(q*vec2(123.34,456.21)); q+=dot(q,q+45.32); return fract(q.x*q.y); }
float noise(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
vec2 cover(vec2 uv,float focus){ float a=res.x/res.y, v=16./9.;
  if(a>v) return vec2(uv.x,(uv.y-.5)*v/a+.5);
  float w=a/v; return vec2(uv.x*w+clamp(focus-w*.5,0.,1.-w),uv.y); }
// When the wind reaches a grain of the picture, 0..1 of the transition.
float gust(vec2 c){ return c.x*.52+noise(c*vec2(3.,5.))*.2+hash(c*91.7)*.06; }
`
const VERT = `#version 300 es
void main(){ vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0,1); }`

const FRAG = COMMON + `
uniform sampler2D A,B,mask,atlas;
uniform float fa,fb,fly,la,lb; uniform vec2 grid; uniform vec4 box[7]; uniform int letter;
out vec4 o;
vec3 a(vec2 uv){ if(la>.5) return texture(A,clamp(uv,.001,.999)).rgb; return texture(A,cover(clamp(uv,.001,.999),fa)).rgb; }
vec3 b(vec2 uv){ if(lb>.5) return texture(B,clamp(uv,.001,.999)).rgb; return texture(B,cover(clamp(uv,.001,.999),fb)).rgb; }

vec3 windows(vec2 uv){                       // the name, with a film in each letter
  vec2 px=uv*res; float cov=texture(mask,uv).a; vec3 c=vec3(1);
  for(int i=0;i<7;i++){ vec4 q=box[i];
    if(px.x<q.x||px.x>q.z||px.y<q.y||px.y>q.w) continue;
    vec2 l=(px-q.xy)/(q.zw-q.xy); float r=(q.z-q.x)/(q.w-q.y)/(8./9.);
    if(r>1.) l.y=(l.y-.5)/r+.5; else l.x=(l.x-.5)*r+.5;
    vec2 cell=vec2(float(i%4),float(i/4)); l=clamp(l,.004,.996);
    vec3 f=texture(atlas,(cell+l)/vec2(4,2)).rgb;
    if(i==letter) f=mix(f,a(uv),smoothstep(.18,.62,fly));
    c=mix(vec3(1),f,cov); }
  return c; }

vec3 sea(vec2 uv){                           // Vela: the tide comes up over the picture
  float x=uv.x*res.x/res.y, lvl=mix(-.12,1.14,p);
  float w=sin(x*5.+time*1.7)*.018+sin(x*11.-time*2.3)*.009+sin(x*23.+time*3.1)*.004;
  float d=lvl+w*(1.-p*.4)-uv.y;
  if(d<0.) return a(uv+vec2(0,.05*p));
  float k=(1.-smoothstep(.0,.75,d))*(1.-smoothstep(.82,1.,p));
  vec2 r=vec2(sin(uv.y*34.-time*3.)+sin(uv.y*13.+x*9.+time*2.),cos(x*21.+time*2.6))*.016*k;
  float ca=noise(vec2(x*9.+sin(uv.y*14.+time),uv.y*12.-time*1.4)); ca=pow(1.-abs(ca*2.-1.),6.);
  vec3 c=b(uv+r); c=mix(c,c*vec3(.45,.72,1.05)+vec3(0,.03,.09),k);
  c+=vec3(.35,.5,.6)*ca*k*.35;
  return c+vec3(.9,.96,1)*(1.-smoothstep(0.,.006,d))*(1.-smoothstep(.9,1.,p)); }

// First Night: the picture folds up like the discharge sheet. s runs along the flap.
bool flap(vec2 q,float th,out vec2 s,out float lit){
  float D=2.6, den=D*cos(th)+q.y*sin(th); if(abs(den)<1e-4) return false;
  float t=q.y*D/den; if(t<0.||t>.5) return false;
  float k=D/(D-t*sin(th)); s=vec2(q.x/k,t); lit=cos(th); return abs(s.x)<=.5; }
vec3 paper(vec2 s){ return vec3(.93,.89,.79)*(.93+.07*noise(s*240.))*(.96+.05*noise(s*7.)); }
vec3 fold(vec2 uv){
  float t1=smoothstep(0.,.48,p)*3.1416, t2=smoothstep(.46,.82,p)*3.1416, go=smoothstep(.8,1.,p);
  vec3 under=b(uv);
  vec2 q=uv-.5; q=q/(1.-go*.55); q.y+=go*go*2.2; q.x-=go*.5; float an=go*.7; q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;
  float shade=1.-.55*smoothstep(0.,.3,p)*(1.-go); vec3 c=under*shade; vec2 s; float lit;
  // second fold: the right half of the folded sheet turns over to the left
  bool second=p>.47; vec2 r=q; float face=0.; bool hit=false;
  if(second){
    if(r.y<=0.&&r.y>=-.5&&r.x<=0.&&r.x>=-.5){ hit=true; c=paper(q)*.97; }
    vec2 f=vec2(r.y+.25,r.x);
    if(flap(f,t2,s,lit)&&abs(s.x)<=.25){ hit=true; c=lit>0.?paper(q)*(.72+.28*lit):paper(q+3.)*(.7-.27*lit); }
    return c; }
  if(q.y<=0.&&q.y>=-.5&&abs(q.x)<=.5){ hit=true; c=a(q+.5); c*=1.-.6*smoothstep(1.2,2.9,t1)*smoothstep(-.5,0.,q.y); }
  if(flap(q,t1,s,lit)){ if(lit>0.) c=a(vec2(s.x,s.y)+.5)*(.45+.55*lit); else c=paper(s)*(.62-.35*lit); }
  return c; }

vec3 rain(vec2 uv){                          // Urithi: rain on the window, and it keeps rising
  float asp=res.x/res.y; float open=0., edge=0.; vec2 bend=vec2(0);
  for(int l=0;l<3;l++){ float n=(l==0?14.:l==1?26.:47.)*max(asp,.6); float cx=uv.x*n; float id=floor(cx);
    float h=hash(vec2(id,float(l)*7.+3.)); float sp=.75+h*1.5; float st=hash(vec2(id*3.1,float(l)+9.))*.5;
    float head=(p*1.55-st)*sp*1.25; float y=1.-uv.y;
    float wob=sin(uv.y*17.+h*40.)*.12; float x=fract(cx)-.5+wob*.6; float wid=.5*smoothstep(0.,.12,head-y+.02);
    float tr=step(y,head)*(1.-smoothstep(wid*.72,wid,abs(x)));
    vec2 dv=vec2(x,(y-head)*n/asp*.55); float drop=1.-smoothstep(.3,.42,length(dv)); if(head<.02) drop=0.;
    bend+=vec2(dv.x,-dv.y)*drop*.09; open=max(open,max(tr,drop)); edge=max(edge,drop*(1.-tr)); }
  open=max(open,smoothstep(.72,.98,p));
  vec3 c=mix(a(uv+vec2(0,.02*p))*(1.-.25*p),b(uv+bend),open);
  return c+edge*pow(max(0.,bend.y*14.+.35),2.)*.35*(1.-p); }

vec3 strata(vec2 uv){                        // Hollow Twin: nine levels, pulled apart
  float n=9., y=1.-uv.y, i=min(floor(y*n),8.); float t=smoothstep(0.,1.,clamp(p*1.75-i*.083,0.,1.));
  float dir=mod(i,2.)<.5?1.:-1.; float rough=(noise(vec2(uv.y*60.,i*9.))-.5)*.05;
  float x=uv.x-dir*t*1.12; bool in_=dir>0.?uv.x>t*1.12+rough*step(.001,t):uv.x<1.-t*1.12+rough*step(.001,t);
  float f=fract(y*n);
  vec3 under=b(vec2(uv.x,uv.y+(1.-t)*.05*dir)); 
  float shd=dir>0.?uv.x-(t*1.12+rough):1.-t*1.12+rough-uv.x;
  if(in_){ vec3 c=a(vec2(x,uv.y)); float cut=smoothstep(0.,.06,t); return c*(1.-cut*.55*(1.-smoothstep(0.,.12,f)))*(1.-cut*.35*smoothstep(.93,1.,f)); }
  return under*(1.-.75*exp(shd*9.)*(1.-smoothstep(.75,1.,t)))*mix(.35,1.,smoothstep(0.,.45,t)); }

vec3 redact(vec2 uv){                        // ClaimGuard: identifiers go behind bars, then the page is read
  float rows=res.x>res.y?17.:27.; float r=floor(uv.y*rows), y=fract(uv.y*rows); float x=uv.x*res.x/res.y*4.;
  float sh=hash(vec2(r,2.))*5.; float c0=floor(x*(.6+hash(vec2(r,5.)))+sh); float h=hash(vec2(c0,r));
  float line=h*.34; float grow=fract(x*(.6+hash(vec2(r,5.)))+sh);
  float on=smoothstep(line,line+.13,p), off=smoothstep(.5+line*.95,.62+line*1.1,p);
  float bar=step(grow,on*1.02)*step(off*1.02,grow); float swap=step(.5+line*.95,p);
  vec3 c=mix(a(uv),b(uv),max(swap,smoothstep(.95,1.,p)));
  float gap=step(.035,y)*step(y,.965); vec3 ink=h>.9?vec3(.36,.94,.72):vec3(.035,.03,.055);
  c=mix(c,ink,bar*mix(1.,gap,smoothstep(.2,.0,abs(p-.5)-.3)));
  return c; }

void main(){ vec2 uv=gl_FragCoord.xy/res; vec3 c;
  if(mode==0) c=windows(uv);
  else if(mode==1){ vec2 cell=(floor(uv*grid)+.5)/grid; c=gust(cell)>p*.8?a(uv):b(uv+vec2((1.-smoothstep(.3,1.,p))*.06,0)); }
  else if(mode==2) c=sea(uv); else if(mode==3) c=fold(uv); else if(mode==4) c=rain(uv);
  else if(mode==5) c=strata(uv); else if(mode==6) c=redact(uv); else c=a(uv);
  o=vec4(c,1); }`

// Kusi is Swahili for the south wind. Every grain is a real pixel of the film, carried off.
const GRAIN_V = COMMON + `
uniform sampler2D A; uniform float fa; uniform vec2 grid; out vec4 col;
void main(){ int w=int(grid.x); vec2 c=(vec2(float(gl_VertexID%w),float(gl_VertexID/w))+.5)/grid;
  float age=(p*.8-gust(c))*3.4; if(age<=0.||age>1.4){ gl_Position=vec4(9); gl_PointSize=0.; return; }
  float h=hash(c*57.3), h2=hash(c*31.1+4.); vec2 q=c;
  float sw=noise(c*4.+vec2(time*.25,p*3.)), a2=age*age;
  q.x+=a2*(.45+h*.9)+age*.03; q.y+=sin(age*5.+sw*8.)*.09*age+(sw-.42)*.5*a2+(h2-.5)*.13*age;
  col=vec4(textureLod(A,cover(c,fa),1.).rgb*(1.+.9*smoothstep(0.,.25,age)*(1.-age*.6)),1.-smoothstep(.55,1.3,age));
  gl_Position=vec4(q*2.-1.,0,1); gl_PointSize=(res.x/grid.x)*mix(1.25,.35+h*.8,smoothstep(0.,.5,age)); }`
const GRAIN_F = `#version 300 es
precision mediump float; in vec4 col; out vec4 o;
void main(){ vec2 d=gl_PointCoord-.5; float r=dot(d,d); if(col.a<.99&&r>.25) discard; o=vec4(col.rgb*col.a,col.a); }`

export async function createReel(canvas, { base = 'show/', still = false } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: still })
  if (!gl) throw Error('WebGL2 is not available')
  const program = (v, f) => {
    const g = gl.createProgram()
    for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s))
      gl.attachShader(g, s)
    }
    gl.linkProgram(g)
    if (!gl.getProgramParameter(g, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(g))
    const names = new Map()
    return { g, u: n => { if (!names.has(n)) names.set(n, gl.getUniformLocation(g, n)); return names.get(n) } }
  }
  const main = program(VERT, FRAG), grain = program(GRAIN_V, GRAIN_F)
  const empty = gl.createVertexArray(); gl.bindVertexArray(empty)

  const texture = () => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t)
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 18, 24, 255]))
    return t
  }
  const upload = (t, src) => { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src) }

  // A film: poster first, then video frames once it is wanted.
  class Source {
    constructor(name) { this.name = name; this.tex = texture(); this.last = -1; this.want = false }
    poster() { return new Promise(done => { const i = new Image(); i.onload = () => { if (this.last < 0) upload(this.tex, i); done() }; i.onerror = done; i.src = base + this.name + '.jpg' }) }
    play(on) {
      this.want = on
      if (on && !this.video) {
        const v = this.video = document.createElement('video')
        Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: base + this.name + '.mp4' })
        v.setAttribute('playsinline', '')
      }
      if (!this.video) return
      if (on && this.video.paused) this.video.play().catch(() => {})
      if (!on && !this.video.paused) this.video.pause()
    }
    update() {
      const v = this.video
      if (v && v.readyState > 1 && v.currentTime !== this.last) { this.last = v.currentTime; upload(this.tex, v) }
    }
  }

  // SILENCE has no film. It is drawn live from the study: 209 measured floods, 59 storms.
  class Floods {
    constructor() { this.tex = texture(); this.c = document.createElement('canvas'); this.c.width = 1280; this.c.height = 720; this.g = this.c.getContext('2d'); this.t = 0; this.label = '' }
    async poster() {
      const d = this.data = await fetch(base + 'floods.json').then(r => r.json())
      this.storms = d.storms.map((date, i) => ({ date, all: d.floods.filter(f => f[4] === i) }))
      this.frame(false)
    }
    // On a tall screen only a narrow strip of the picture shows, so the map is drawn smaller and higher.
    frame(tall) {
      const d = this.data, z = this.z = tall ? .5 : 1, cy = tall ? 215 : 372
      const xy = ([x, y]) => [845 + (x + 73.915) * 1700 * z, cy - (y - 40.722) * 2240 * z]
      this.land = document.createElement('canvas'); this.land.width = 1280; this.land.height = 720
      const g = this.land.getContext('2d'); g.fillStyle = '#06323b'; g.fillRect(0, 0, 1280, 720)
      g.strokeStyle = '#0b414b'; g.lineWidth = 1.5
      for (let r = 40; r < 1100; r += 34) { g.beginPath(); for (let a = 0; a <= 200; a++) { const q = a / 200 * TAU, k = r + Math.sin(q * 5 + r) * 7 + Math.sin(q * 3 - r * .6) * 9; g.lineTo(845 + Math.cos(q) * k * 1.1, cy + Math.sin(q) * k) } g.stroke() }
      g.fillStyle = '#0f5560'; g.strokeStyle = '#2b7a84'; g.lineWidth = 1.2
      for (const p of d.land) { g.beginPath(); for (const q of p) g.lineTo(...xy(q)); g.closePath(); g.fill(); g.stroke() }
      this.pts = d.floods.map(f => ({ at: xy(f), silent: f[2], mm: f[3], storm: f[4] }))
      this.draw(0); upload(this.tex, this.c)
    }
    play(on) { this.want = on }
    update(now) { if (!this.want || !this.pts || now - (this.prev || 0) < .03) return; this.prev = now; this.draw(now); upload(this.tex, this.c) }
    draw(now) {
      const g = this.g, S = this.storms, step = .62, hold = 5, len = S.length * step + hold, t = (now + 9) % len, cur = t / step
      g.drawImage(this.land, 0, 0)
      for (const p of this.pts) {
        const age = cur - p.storm; if (age < 0) continue
        const [x, y] = p.at, r = (3.5 + Math.sqrt(p.mm) * .42) * (this.z < 1 ? .62 : 1), pop = Math.min(1, age * 3)
        g.beginPath(); g.arc(x, y, r * pop, 0, TAU)
        if (p.silent) { g.fillStyle = '#ffd84d'; g.globalAlpha = 1 } else { g.fillStyle = '#9fd6d8'; g.globalAlpha = .5 }
        g.fill()
        if (age < 2.6) { g.globalAlpha = (1 - age / 2.6) * .9; g.lineWidth = 2; g.strokeStyle = p.silent ? '#ffd84d' : '#d8f3f2'; g.beginPath(); g.arc(x, y, r + age * 26 * this.z, 0, TAU); g.stroke() }
        g.globalAlpha = 1
      }
      const i = Math.min(S.length - 1, Math.floor(cur)), seen = this.pts.filter(p => p.storm <= i)
      this.label = `${S[i].date}. Measured so far: ${seen.length}. Never reported: ${seen.filter(p => p.silent).length}.`
    }
  }

  // Kusi and Vela are one live world. If a device can't draw it, their films play as before.
  let world = null
  const card = gl.getExtension('WEBGL_debug_renderer_info'), soft = card && /swiftshader|llvmpipe|basic render/i.test(gl.getParameter(card.UNMASKED_RENDERER_WEBGL))
  try { if (!still && !soft) world = createWorld(gl, { light: Math.min(innerWidth, innerHeight) < 700 }) } catch (e) { console.info('Playing the films instead.', e.message) }
  const sources = FILMS.map(f => f.live ? new Floods() : new Source(f.id))
  const letters = new Source(world && innerWidth >= 900 && !navigator.connection?.saveData ? 'letters-hd' : 'letters')
  await Promise.all([letters.poster(), ...sources.map((s, i) => world && i < 2 ? 0 : s.poster())])

  // The letters. Outlines at three widths of one variable font, blended here, so a letter can grow wider.
  const mask = document.createElement('canvas'), m = mask.getContext('2d'), maskTex = texture()
  const wide = new Array(7).fill(.45), aim = new Array(7).fill(.45)
  const CAP = 1350
  let W = 1, H = 1, dpr = 1, hover = -1, floor = 1e5
  function glyph(ch, w) {
    const { o, w: masters } = GLYPHS[ch], i = w < 1 ? 0 : 1, f = clamp(w - i), a = masters[i], b = masters[i + 1]
    const v = k => a[k] + (b[k] - a[k]) * f, path = new Path2D(); let k = 1
    for (const op of o) {
      if (op === 'M') { path.moveTo(v(k), v(k + 1)); k += 2 } else if (op === 'L') { path.lineTo(v(k), v(k + 1)); k += 2 }
      else if (op === 'Q') { path.quadraticCurveTo(v(k), v(k + 1), v(k + 2), v(k + 3)); k += 4 } else path.closePath()
    }
    return { path, w: v(0) }
  }
  function layout() {
    const tall = H > W * 1.05
    const rows = tall ? [[0, 1, 2], [3, 4, 5, 6]] : [[0, 1, 2, 3, 4, 5, 6]]
    const pad = Math.max(16 * dpr, W * .028), top = (tall ? .105 : .125) * H, room = Math.min((tall ? .54 : .55) * H, floor * dpr - top), gap = tall ? H * .012 : 0
    const rh = (room - gap * (rows.length - 1)) / rows.length, out = []
    rows.forEach((row, r) => {
      const g = row.map(i => glyph(WORD[i], wide[i])), total = g.reduce((s, q) => s + q.w, 0) - 60, sx = (W - pad * 2) / total, sy = rh / CAP
      let x = pad - 30 * sx
      row.forEach((i, j) => { out[i] = { ...g[j], x, y: top + r * (rh + gap) + rh, sx, sy }; x += g[j].w * sx })
    })
    return out
  }
  // A point inside each letter's ink, to fly through. Font units, as a share of width and cap height.
  const DOOR = { S: [.5, .5], A: [.5, .86], N: [.5, .5], D: [.17, .5], E: [.19, .5], P: [.2, .4] }
  const door = (g, i) => [DOOR[WORD[i]][0] * g.w, DOOR[WORD[i]][1] * CAP]
  const boxes = new Float32Array(28)
  let placed = [], before = 0, warm = false
  function drawMask(letter, fly) {
    if (mask.width !== W || mask.height !== H) { mask.width = W; mask.height = H }
    m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, W, H)
    placed = layout()
    const g = placed[letter], [dx, dy] = door(g, letter), fx = g.x + dx * g.sx, fy = g.y - dy * g.sy
    const z = Math.exp(Math.pow(fly, 1.35) * Math.log(90)), k = 1 - Math.pow(1 - clamp(fly * 1.15), 3)
    const cx = fx + (W / 2 - fx) * k, cy = fy + (H / 2 - fy) * k
    placed.forEach((q, i) => {
      const x = cx + (q.x - fx) * z, y = cy + (q.y - fy) * z
      const x1 = x + q.w * q.sx * z, y0 = y - (CAP + 30) * q.sy * z, y1 = y + 30 * q.sy * z
      boxes.set([x, H - y1, x1, H - y0], i * 4)
      if (x1 < 0 || x > W || y1 < 0 || y0 > H) return
      m.setTransform(q.sx * z, 0, 0, -q.sy * z, x, y); m.fillStyle = '#000'; m.fill(q.path)
    })
    upload(maskTex, mask)
  }

  const bind = (unit, tex, prog, name) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(prog.u(name), unit) }

  // state: {mode, p, a, b, letter}. Mode 0 is the name, 1 to 6 the hand-overs, 9 a film at rest.
  function render(s, now) {
    const name = s.mode === 0
    let moving = false
    for (let i = 0; i < 7; i++) {
      aim[i] = hover < 0 ? .45 + Math.sin(now * .55 + i * .9) * .13 : i === hover ? 1.55 : .16
      const d = aim[i] - wide[i]; wide[i] += d * (still ? 1 : .11); if (Math.abs(d) > .002) moving = true
    }
    letters.play(name && s.p < .7)
    sources.forEach((q, i) => q.play(world && i < 2 ? false : name ? i === s.letter && s.p > .02 : i === s.a || (s.mode !== 9 && i === s.b)))
    if (s.hold) wide.splice(0, 7, ...s.hold)
    if (name) letters.update()
    sources[s.a].update(now); if (s.b !== s.a) sources[s.b]?.update(now)
    let live = null
    if (world) {
      placed = layout(); world.tick(s.g ?? 0, Math.min(60, (now - before) * 1000)); before = now
      const doors = placed.map((q, i) => world.door(placed, i, DOOR[WORD[i]]))
      if (name) { world.name({ placed, wide, letter: s.letter, p: s.letter ? s.p : s.g ?? s.p, now, doors, atlas: letters.tex, film: sources[s.letter].tex, focus: FILMS[s.letter].focus }); return moving }
      if (s.a < 2 || s.b < 2) { live = world.view(s.g, now, doors[0], s.a > 1 || s.b > 1); if (s.a < 2 && s.b < 2) return moving }
      gl.bindVertexArray(empty)
    } else if (name) drawMask(s.letter, s.p)
    gl.viewport(0, 0, W, H); gl.disable(gl.BLEND); gl.useProgram(main.g)
    const pick = i => live && i < 2 ? live : sources[i].tex; bind(0, pick(s.a), main, 'A'); bind(1, pick(s.b), main, 'B'); gl.uniform1f(main.u('la'), live && s.a < 2 ? 1 : 0); gl.uniform1f(main.u('lb'), live && s.b < 2 ? 1 : 0); bind(2, maskTex, main, 'mask'); bind(3, letters.tex, main, 'atlas')
    const cell = Math.max(4 * dpr, Math.sqrt(W * H / 62000)), gx = Math.round(W / cell), gy = Math.round(H / cell)
    const shared = q => { gl.uniform2f(q.u('res'), W, H); gl.uniform1f(q.u('p'), s.p); gl.uniform1f(q.u('time'), now % 1000); gl.uniform1i(q.u('mode'), s.mode); gl.uniform2f(q.u('grid'), gx, gy); gl.uniform1f(q.u('fa'), FILMS[s.a].focus) }
    shared(main); gl.uniform1f(main.u('fb'), FILMS[s.b].focus); gl.uniform1f(main.u('fly'), s.p)
    gl.uniform1i(main.u('letter'), s.letter ?? 0); gl.uniform4fv(main.u('box[0]'), boxes)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    if (s.mode === 1) {
      gl.useProgram(grain.g); shared(grain); bind(0, pick(s.a), grain, 'A')
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, gx * gy)
    }
    return moving
  }
  return {
    render,
    resize(w, h, ratio) { dpr = ratio; W = canvas.width = Math.round(w * ratio); H = canvas.height = Math.round(h * ratio); sources[4].frame(H > W * 1.05); if (world) { world.size(W, H, ratio); if (!warm) { warm = true; placed = layout(); world.warm({ placed, wide, now: 0, doors: placed.map((q, i) => world.door(placed, i, DOOR[WORD[i]])), atlas: letters.tex, film: sources[2].tex, focus: .5 }) } } },
    get world() { return world },
    films() { world = null; sources.slice(0, 2).forEach(s => s.poster()) },
    point(x, y) { world?.point(x, y) },
    hover(i) { hover = i },
    floor(y) { floor = y }, // the words under the name start here
    spread(list) { list.forEach((v, i) => { wide[i] = v }) },
    letterAt(x, y) { x *= dpr; y *= dpr; return placed.findIndex(q => x >= q.x && x <= q.x + q.w * q.sx && y <= q.y && y >= q.y - CAP * q.sy) },
    letterBox(i) { const q = placed[i]; return q && { x: q.x / dpr, w: q.w * q.sx / dpr, y: (q.y - CAP * q.sy) / dpr, h: CAP * q.sy / dpr } },
    pause() { letters.play(false); sources.forEach(q => q.play(false)) },
    floodLabel: () => sources[4].label,
    sources, letters, gl, mask,
  }
}
