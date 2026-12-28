const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const base=process.env.HOME_URL||'http://127.0.0.1:8765/'
 const browser=await chromium.launch({channel:'chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']})
 try{
 // Plain page: less motion asked for
 const calm=await browser.newPage({reducedMotion:'reduce'}),errors=[]
 calm.on('pageerror',e=>errors.push(e.message))
 await calm.goto(base+'reel.html');await calm.waitForTimeout(500)
 assert.equal(await calm.locator('html.live').count(),0)
 assert.equal(await calm.locator('.film:visible').count(),7)
 for(const width of [320,360,390,430,768,1024,1440]){await calm.setViewportSize({width,height:820});assert(await calm.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'plain overflow '+width)}
 // Live page
 for(const [width,height] of [[390,844],[1280,800]]){
 const p=await browser.newPage({viewport:{width,height}});p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'reel.html');await p.waitForSelector('html.live',{timeout:30000})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
 for(const i of [0,4,6]){
   const id=['kusi','vela','night','urithi','silence','hollow','claims'][i]
   if(i)await p.locator('.rail button').nth(i).click();else await p.locator('#fly').press('Enter')
   await p.waitForFunction(id=>getComputedStyle(document.getElementById(id)).opacity==='1'&&document.querySelectorAll('.film').length===7&&!document.getElementById(id).inert,id,{timeout:30000})
   assert.equal(await p.locator('.film:not([inert])').count(),1)
   const b=await p.locator('#'+id+' h2').boundingBox();assert(b.y>40&&b.x+b.width<=width,'title fits '+id)
   await p.waitForTimeout(700)
 }
 await p.locator('#claims [data-film]').click();assert(await p.locator('#film').evaluate(d=>d.open))
 await p.keyboard.press('Escape');assert(!await p.locator('#film').evaluate(d=>d.open))
 assert.equal(await p.evaluate(()=>window.__reel.reel.gl.getError()),0)
 await p.close()}
 // Job post matcher, personal links and the chess board
 for(const width of [390,1280]){
 const p=await browser.newPage({viewport:{width,height:820}});p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'reel.html#match');await p.waitForSelector('#ask[open]');await p.click('#askform .btn');assert.match(await p.textContent('#note'),/Paste a job post/)
 await p.fill('#post','Line cook wanted');await p.click('#askform .btn');assert.match(await p.textContent('#note'),/find any skills/)
 await p.fill('#post','We use React, TypeScript, C, PostgreSQL and Kubernetes.');await p.fill('#who','<b>Acme</b>');await p.click('#askform .btn')
 assert.match(await p.textContent('.hero h1'),/Hello, bAcmeb\. 3 of 5/);assert.match(await p.textContent('#gaps'),/Kubernetes/);assert.match(await p.textContent('#learning'),/C:/)
 for(const u of await p.locator('#rows a').evaluateAll(a=>a.map(x=>x.href)))assert(u.startsWith('https://github.com/'))
 await p.click('#share');const url=await p.inputValue('#url');assert.match(url,/#for-[A-Za-z0-9-]+--[a-z0-9-]+$/)
 await p.goto('about:blank');await p.goto(base+'reel.html'+new URL(url).hash);await p.waitForSelector('html.live',{timeout:30000});assert.match(await p.textContent('.hero h1'),/3 of 5/)
 const n=await p.locator('.rail button:not([hidden])').count();assert(n>0&&n<7);await p.locator('#again').click();assert.equal(await p.locator('.rail button:not([hidden])').count(),7)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.goto(base+'chess/');await p.waitForFunction(()=>!document.querySelector('#say').textContent.includes('Loading'));assert.equal(await p.locator('#board button').count(),64)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.close()}
 assert.deepEqual(errors,[])
 console.log('Reel verified: plain page, live page, jumps, film window')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
