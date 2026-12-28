const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const page=await browser.newPage({reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',err=>errors.push(err.message))
 await page.goto((process.env.HOME_URL||'http://127.0.0.1:8765/')+'work.html',{waitUntil:'domcontentloaded'})
 page.setDefaultTimeout(10000)
 assert.deepEqual(await page.locator('#work section h2').allTextContents(),['SILENCE','ClaimGuard','Urithi','PathWise','Angstrom Lab','AAC Lab'])
 assert.equal(await page.locator('#archive article').count(),11)
 for(const width of [320,360,390,430,720,768,820,1024,1280,1440]){
   await page.setViewportSize({width,height:850})
   const layout=await page.evaluate(()=>[document.documentElement.scrollWidth<=innerWidth,getComputedStyle(document.querySelector('#archive')).gridTemplateColumns.split(' ').length])
   assert.deepEqual(layout,[true,width>720?2:1],'layout at '+width+' '+layout)
 }
 for(const [i,n] of [11,2,2,6,1,11].entries()){
   await page.locator('#filters button').nth(i%5).click()
   assert.equal(await page.locator('#archive article:visible').count(),n)
 }
 for(const video of await page.locator('#work video').all()){
   await video.scrollIntoViewIfNeeded()
   const seconds=await video.evaluate(async v=>{await v.play();v.pause();return v.duration})
   assert(Math.abs(seconds-8)<0.3)
 }
 await page.locator('#theme').click()
 assert.deepEqual(errors,[])
 console.log('Verified six features, 11 cards, five filters, project videos, ten widths')
 }finally{await browser.close()}
})()
