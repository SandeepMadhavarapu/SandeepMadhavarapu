const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const page=await browser.newPage({reducedMotion:'reduce'})
    const base=process.env.PASSPORT_BASE||'http://127.0.0.1:8765/'
    for(const part of ['passport/','atlas/']){
      await page.goto(base+part)
      if(part==='atlas/') await page.waitForSelector('#sky button')
      else assert.equal(await page.locator('article a').count(),6)
      await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
      for(const mode of ['dark','light']){
        await page.emulateMedia({colorScheme:mode})
        if(part==='atlas/'&&mode==='light')await page.click('#theme')
        for(const width of [320,390,768,1366]){
          await page.setViewportSize({width,height:900})
          assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),part+' overflow '+width)
        }
        const issues=await page.evaluate(async()=>(await axe.run({runOnly:['color-contrast']})).violations.flatMap(v=>v.nodes.map(n=>[n.target,n.failureSummary])))
        console.log(part,mode,issues.slice(0,4))
        assert.equal(issues.length,0)
      }
    }
    await page.goto(base+'passport/')
    if(!process.env.PASSPORT_BASE){
      const pdf=await page.pdf({preferCSSPageSize:true,path:'public/passport/sandeep-engineering.pdf'})
      const pages=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]
      console.log('Passport pages',pages.length)
      assert.equal(pages.length,1)
    }
  }finally{await browser.close()}
})()
