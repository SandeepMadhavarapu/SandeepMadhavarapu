const fs=require('fs'),{chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const page=await browser.newPage({reducedMotion:'reduce'})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.setDefaultTimeout(7000)
const url=process.env.OS_URL||'http://127.0.0.1:8765/os/'
await page.goto(url)
await page.waitForSelector('canvas')
const click=s=>page.locator(s).click(),txt=s=>page.locator(s).innerText()
const mode=async k=>{await click('[data-mode="'+k+'"]');await page.waitForSelector('[data-mode="'+k+'"][aria-pressed=true]')}
const project=async j=>{await click('[data-project="'+j+'"]');await page.waitForSelector('[data-project="'+j+'"][aria-pressed=true]')}
const timing=await page.evaluate(()=>performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)
for(let k=0;k<6;k++){
 await mode(k)
 for(let w of [320,390,768,1440]){
 await page.setViewportSize({width:w,height:860})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+k+' '+w)
 }
 console.log('OS view',k,await txt('h1'))
 if(k===1||k===3||k===4)for(let j=0;j<4;j++){
 await project(j)
 if(k===1){assert(await page.locator('#edges a').count()>0,'dependency map '+j);await click('#run summary');assert(await page.locator('pre').isVisible())}
 if(k===3){let old=await txt('#out');if(j<2)await page.locator('#x0').fill(j?'AB0753':'501');else await click('#x0');assert.notEqual(old,await txt('#out'))}
 if(k===4){await click('#playback');await click('#playback');assert((await txt('#entry')).length>12)}
 }
 if(k===2){assert.match(await txt('#evaluation'),/20 \/ 32/);await page.locator('#model').selectOption('1');assert.match(await txt('#evaluation'),/11 \/ 32/)}
 if(k===2)for(let j=0;j<4;j++){await page.locator('#sample').selectOption(String(j));assert.equal(await page.locator('.bar').count(),4)}
}
await click('#motion');await click('#theme')
assert.deepEqual(errors,[])
let issues=[]
if(!process.env.OS_URL){
 await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
 for(let k=0;k<6;k++){await mode(k);let list=await page.evaluate(async()=> (await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']})).violations.map(v=>[v.id,v.nodes[0].target]));if(list.length)issues.push([k,list])}
 const bytes=fs.statSync('public/os/index.html').size+fs.statSync('public/os/evidence.json').size
 const report={utc:new Date().toISOString(),domReadyMs:Math.round(timing),bytes,issues}
 console.log('OS report',JSON.stringify(report))
 if(bytes>1500000||timing>3000)throw Error('Size or DOM timing exceeds budget')
 assert.deepEqual(issues,[])
 if(fs.existsSync('records/performance.json')){
 const prev=JSON.parse(fs.readFileSync('records/performance.json'))
 if(bytes>prev.bytes*1.35||timing>Math.max(900,prev.domReadyMs*2))console.log('::warning::Bundle or DOM readiness regressed since the previous deployment')
 }
 for(let f of ['performance','performance-'+report.utc.slice(0,10)])fs.writeFileSync('records/'+f+'.json',JSON.stringify(report,null,2))
}
}finally{await browser.close()}
})()