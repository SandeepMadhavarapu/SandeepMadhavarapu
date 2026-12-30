// Opens the built site in Chrome and uses it. No packages: it talks to Chrome through a pipe.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict')
const base=process.env.HOME_URL||'http://127.0.0.1:8765/'
const exe=[process.env.CHROME,'/usr/bin/google-chrome','/opt/google/chrome/chrome','C:/Program Files/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f=>f&&fs.existsSync(f))
assert(exe,'Chrome not found')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'home-check-')),sleep=ms=>new Promise(r=>setTimeout(r,ms))
const chrome=spawn(exe,['--headless=new','--remote-debugging-pipe','--user-data-dir='+dir,'--no-first-run','--hide-scrollbars','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',...(process.env.CI?['--no-sandbox']:[]),'about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe']})
let id=0,rest='';const wait=new Map,errors=[]
chrome.stdio[4].on('data',d=>{rest+=d;const parts=rest.split('\0');rest=parts.pop();for(const p of parts){const m=JSON.parse(p);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(wait.has(m.id)){const [ok,no]=wait.get(m.id);wait.delete(m.id);m.error?no(Error(m.error.message)):ok(m.result)}}})
const send=(method,params={},sessionId)=>new Promise((ok,no)=>{wait.set(++id,[ok,no]);chrome.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0')})
const open=async(url,{width=1280,height=800,calm=true}={})=>{
 const {targetId}=await send('Target.createTarget',{url:'about:blank'}),{sessionId}=await send('Target.attachToTarget',{targetId,flatten:true}),c=(m,p)=>send(m,p,sessionId)
 await c('Page.enable');await c('Runtime.enable')
 await c('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:calm?'reduce':'no-preference'}]})
 const p={size:(w,h)=>c('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<760}),
  run:async expression=>{const r=await c('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||expression);return r.result.value},
  until:async(e,say=e,ms=25000)=>{const end=Date.now()+ms;while(!await p.run(e).catch(()=>false)){if(Date.now()>end)throw Error('Timed out: '+say);await sleep(100)}},
  close:()=>send('Target.closeTarget',{targetId})}
 await p.size(width,height);await c('Page.navigate',{url:base+url});await p.until("document.readyState==='complete'",'load '+url);return p}
const limit=setTimeout(()=>{console.error('Homepage check ran out of time');chrome.kill();process.exit(1)},150000)
;(async()=>{
 const p=await open('')
 await p.until("window.blocks?.still||document.querySelector('.still,#still')",'opening')
 for(const [w,h] of [[320,640],[360,740],[390,844],[430,932],[768,1024],[1024,768],[1280,800],[1440,900]]){await p.size(w,h);await sleep(120);assert(await p.run('document.documentElement.scrollWidth<=innerWidth'),'sideways scroll at '+w)}
 for(const a of ['work','silence','claims','urithi','path','heat','aac','kusi','vela','night','hollow','cup','helios','mediz','radar','ihh','zuri','meridian','city','match','fit','test','ask','break','wrong','certificates','outside','contact'])assert(await p.run(`!!document.getElementById('${a}')`),'missing #'+a)
 assert.equal(await p.run("document.querySelectorAll('h1').length"),1)
 assert.equal(await p.run("document.querySelectorAll('img:not([alt])').length"),0)
 assert.deepEqual(await p.run("[...document.querySelectorAll('a[href^=\"#\"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.querySelector(h))"),[],'broken page links')
 assert.deepEqual(await p.run("(async()=>{const u=new Set([...document.querySelectorAll('a[href],img[src],video[src],video[poster],source[src]')].flatMap(e=>[e.href,e.src,e.poster]).filter(x=>typeof x==='string'&&x.startsWith(location.origin)).map(x=>x.split('#')[0])),bad=[];for(const x of u)if(!(await fetch(x,{method:'HEAD'})).ok)bad.push(x);return bad})()"),[],'missing files')
 // The job match lines up a post, links every yes to proof, counts fairly and says when a role doesn't fit
 await p.run("document.querySelector('#match').scrollIntoView()");await p.until('window.fit?.result?.items.length>5','job match')
 const post=t=>p.run(`(()=>{const b=document.querySelector('#fit textarea');b.value=${JSON.stringify(t)};b.dispatchEvent(new InputEvent('input',{inputType:'insertFromPaste'}));return 1})()`)
 for(let i=1;i<4;i++){await p.run(`document.querySelectorAll('#fit .pre button')[${i}].click()`);assert(await p.run("fit.result.items.every(i=>i.status==='no'||i.href&&(i.href[0]!=='#'||document.querySelector(i.href)))&&document.querySelectorAll('.glow mark').length===fit.result.spans.length&&document.querySelector('.glow').textContent.trim()===document.querySelector('#fit textarea').value.trim()"),'sample post '+i)}
 await post('Backend Intern, Summer 2027\nPython, Go or Rust. Kubernetes. PhD required.');await p.until('fit.result.items.some(i=>i.name==="Kubernetes")','pasted post')
 assert.deepEqual(await p.run('[fit.result.shown,fit.result.total,fit.result.blockers]'),[4,6,['Graduate degree']]);assert.match(await p.run("document.querySelector('#fit .note').textContent"),/Graduate degree/);assert.match(await p.run('fit.summary()'),/Not yet: .*Kubernetes/)
 await post('');await p.until("/Paste a job post/.test(document.querySelector('#fit .sum').textContent)",'empty post')
 // Ask my code answers from the index, admits when it can't, and links every line
 await p.run("document.querySelector('#ask').scrollIntoView()");await p.until("document.querySelectorAll('#ao li a').length>0",'search')
 for(let i=0;i<5;i++){await p.run(`document.querySelectorAll('.eg button')[${i}].click()`);assert(await p.run("[...document.querySelectorAll('#ao a')].length>0&&[...document.querySelectorAll('#ao a')].every(a=>a.href.startsWith('https://github.com/SandeepMadhavarapu/')||a.getAttribute('href')[0]==='#'&&document.querySelector(a.getAttribute('href')))"),'example question '+i)}
 await p.run("document.querySelector('#aq').value='xyzzyxyzzy';document.querySelector('#ask form').requestSubmit()");assert.equal(await p.run("document.querySelectorAll('#ao li').length"),0)
 // Pressing Ask always changes something, everyday questions are answered, and every figure in those answers is on the page
 const ask=q=>p.run(`(()=>{document.querySelector('#aq').value=${JSON.stringify(q)};document.querySelector('#ask .btn').click();return document.querySelector('#as').textContent+' '+document.querySelector('#ao').textContent})()`)
 assert.notEqual(await ask('What is your GPA?'),await ask('What is your GPA?'));assert.match(await ask(''),/Type a question/)
 for(const [q,a] of [['What is your GPA?',/3\.82/],['Are you looking for an internship?',/Summer 2027/],['Do you play football?',/captain/],['What is Kusi?',/M-PESA/],['What are the limits of ClaimGuard?',/misread 5/]])assert.match(await ask(q),a,q)
 assert.deepEqual(await p.run("import('./show/ask.js').then(({page})=>{const c=document.body.cloneNode(true);c.querySelector('#ask').remove();const t=c.textContent;return page.filter(([,x,id])=>!document.getElementById(id)||(x.match(/\\d[\\d.,]*\\d/g)||[]).some(n=>!t.includes(n))).map(r=>r[1])})"),[])
 for(let i=0;i<6;i++)assert(await p.run(`(()=>{document.querySelectorAll('.pick button')[${i}].click();const a=document.querySelector('#break .a').textContent;document.querySelector('#break .btn').click();return a!==document.querySelector('#break .a').textContent})()`),'break '+i)
 await p.close()
 // The opening moves, every sculpture can be chosen, and it stops when asked
 const m=await open('',{calm:false});await m.until('window.blocks?.info?.frames>2','moving opening')
 for(let i=0;i<8;i++){await m.run(`document.querySelectorAll('.steps button')[${i}].click()`);assert.equal(await m.run('blocks.scene'),i)}
 await m.run("document.querySelector('#hold').click()");assert.equal(await m.run('blocks.held'),true);await m.close()
 // Chess: the referee knows the rules and the engine answers
 for(const width of [390,1280]){const c=await open('chess/',{width});await c.until("document.querySelectorAll('#board button').length===64",'chess board');assert(await c.run('document.documentElement.scrollWidth<=innerWidth'),'chess width '+width);await c.close()}
 const e=await open('chess/');assert.match(await e.run("new Promise((ok,no)=>{const w=new Worker(new URL('./engine.mjs',location),{type:'module'});w.onmessage=x=>ok(x.data.move);w.onerror=()=>no(Error('engine'));w.postMessage({moves:['e2e4','a7a6','d2d4'],ms:300})})"),/^[a-h][1-8][a-h][1-8]/);await e.close()
 // Old links still arrive
 for(const [from,to] of [['reel.html','#work'],['reel.html#kusi','#kusi'],['atlas/','#work'],['atlas/#0/8','#mediz'],['atlas/#0/15','#verify'],['atlas/#lab','#test'],['passport/','#test'],['lab/#urithi','#break'],['os/#engineer/0','#test'],['ask.html','#ask']]){const r=await open(from);await r.until(`location.hash==='${to}'&&!/reel|atlas|passport|lab|os\\/|ask/.test(location.pathname)&&!!document.querySelector('${to}')`,from);await r.close()}
 assert.deepEqual(errors,[])
 console.log('Homepage verified: eight widths, every page link and file, eight sculptures, pause, job match, search, break tests, chess, old links')
})().then(()=>0,e=>{console.error(e);return 1}).then(async code=>{clearTimeout(limit);await send('Browser.close').catch(()=>{});await sleep(400);try{fs.rmSync(dir,{recursive:true,force:true,maxRetries:3})}catch{}process.exit(code)})
