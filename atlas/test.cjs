const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage({reducedMotion:'reduce'})
p.setDefaultTimeout(10000)
const base=process.env.ATLAS_URL||'http://127.0.0.1:8765/atlas/'
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(base)
await p.waitForSelector('#list button')
assert.equal(await p.locator('#list button').count(),17)
for(let w of [320,390,768,1366]){
 await p.setViewportSize({width:w,height:840})
 for(let j=0;j<17;j++){
 await p.goto(base+'#0/'+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,15,18,19][j])
 await p.waitForSelector('#list [data-p="'+j+'"][aria-pressed=true]')
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))console.log('Overflow',await p.evaluate(()=>Array.from(document.querySelectorAll('*')).filter(x=>x.getBoundingClientRect().right>innerWidth).map(x=>[x.tagName,x.className,x.id,x.getBoundingClientRect().right]).slice(0,6)))
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+w+' '+j)
 if(w===390)await p.locator('video').evaluate(async v=>{v.muted=true;await v.play();v.pause();if(v.duration<7)throw Error('short chapter')})
 }
 console.log('Atlas width',w)
}
for(let j=1;j<=5;j++){
 await p.locator('[data-r="'+j+'"]').click()
 await p.waitForSelector('[data-r="'+j+'"][aria-pressed=true]')
}
await p.goto(base+'#lab')
for(let j=0;j<3;j++)await p.locator('[data-c="'+j+'"]').click()
await p.goto(base+'#film')
await p.waitForSelector('#screen video')
await p.locator('#screen video').evaluate(async v=>{v.muted=true;await v.play();v.pause();if(Math.abs(v.duration-80)>1)throw Error('duration')})
assert.deepEqual(errors,[])
console.log('Atlas verified 17 project pages, 5 roles, 17 clips, comparisons and film')
}finally{await browser.close()}
})()