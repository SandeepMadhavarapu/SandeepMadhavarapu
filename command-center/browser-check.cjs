const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
  try{
    const page=await browser.newPage({reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto(process.env.WORKSPACE_URL||'http://127.0.0.1:8765/command-center/');
    await page.locator('#run').click();
    assert.equal(await page.locator('#verdict').textContent(),'READY');
    await page.locator('#fixture').selectOption('2');
    await page.locator('#run').click();
    assert.equal(await page.locator('#verdict').textContent(),'HOLD');
    assert.ok(await page.locator('#checks .fail').count()>0);
    await page.locator('#reset').click();
    assert.equal(await page.locator('#verdict').textContent(),'Awaiting run');
    await page.locator('[data-view=universe]').click();
    await page.locator('#project option').first().waitFor({state:'attached'});
    await page.locator('#project').selectOption('1');
    assert.equal(await page.locator('#project-detail h3').textContent(),'ClaimGuard');
    await page.locator('#right').click();
    await page.locator('[data-view=recruiter]').click();
    await page.getByRole('button',{name:'Applied ML'}).click();
    assert.equal(await page.locator('#role-cards article').count(),3);
    await page.locator('[data-view=xray]').click();
    await page.locator('#check-select').selectOption('3');
    await page.locator('#source-code .hit').first().waitFor();
    assert.match(await page.locator('#source-note').textContent(),/Claim total/);
    await page.locator('[data-view=history]').click();
    await page.locator('#older').click();
    assert.notEqual(await page.locator('#revision').inputValue(),'0');
    await page.locator('[data-view=benchmark]').click();
    await page.locator('#bench-run').click();
    assert.equal(await page.locator('#bench-results .card').count(),2);
    for(const width of [320,390,768,1280]){
      await page.setViewportSize({width,height:850});
      for(const view of ['command','universe','recruiter','xray','history','benchmark']){
        await page.goto((process.env.WORKSPACE_URL||'http://127.0.0.1:8765/command-center/')+'#'+view);
        await page.locator('#'+view).waitFor({state:'visible'});
        const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,
          outside:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1)
            .slice(0,8).map(e=>[e.tagName,e.id,e.className,e.getBoundingClientRect().right])}));
        assert.ok(layout.scroll<=layout.width,view+' overflows at '+width+' '+JSON.stringify(layout));
      }
    }
    assert.deepEqual(errors,[]);
    const home=await browser.newPage({reducedMotion:'reduce'});
    await home.addInitScript(()=>Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>2}));
    for(const width of [320,390,768,1024,1440]){
      await home.setViewportSize({width,height:900});
      await home.goto(new URL('../',process.env.WORKSPACE_URL||'http://127.0.0.1:8765/command-center/').href,{waitUntil:'domcontentloaded'});
      await home.locator('#scenes button').nth(1).click();
      assert.match(await home.locator('#state').textContent(),/ClaimGuard/);
      await home.locator('#cmd').click();
      assert.ok(await home.locator('#menu').isVisible());
      await home.locator('#close').click();
      assert.ok(await home.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Homepage overflow at '+width);
    }
    await home.close();
    console.log('Workspace browser checks passed');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
