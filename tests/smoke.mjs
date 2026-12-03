import { chromium, devices } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
await mkdir('qa-artifacts',{recursive:true});
for(const [name,config] of [['desktop',{viewport:{width:1440,height:900}}],['mobile',{...devices['iPhone 13'],defaultBrowserType:undefined}]]){
 const context=await browser.newContext(config);
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('20 / 20')&&document.querySelector('#status').textContent.includes('WebGL ready'),{},{timeout:120000});
 const canvas=page.locator('canvas');
 await canvas.waitFor({state:'visible'});
 await page.waitForTimeout(1000);
 const before=await canvas.screenshot();
 await page.locator('[data-view=back]').click();
 await page.waitForTimeout(800);
 const after=await canvas.screenshot();
 assert(!before.equals(after),name+' view switch should change canvas');
 await page.locator('[data-layer=ventricles]').check();
 await page.locator('#opacity').fill('0.4');
 await page.locator('#region').selectOption('medulla');
 assert((await page.locator('#clinical').textContent()).includes('远外侧'));
 const counts={midbrain:5,pons:6,medulla:5,thalamus:6};
 for(const [region,count] of Object.entries(counts)){
   await page.locator('#region').selectOption(region);
   assert.equal(await page.locator('#subtype option').count(),count);
   for(let i=0;i<count;i++){
     await page.locator('#subtype').selectOption(String(i));
     assert((await page.locator('#clinical').textContent()).includes('危险警示'));
   }
 }
 await page.locator('#history').selectOption({index:3});
 await page.locator('#surface').selectOption({index:3});
 await page.locator('#dva').selectOption({index:1});
 assert((await page.locator('#discussion').textContent()).includes('静脉性梗死'));
 await page.locator('#teachingView').click();
 await page.locator('#simPlace').click();
 assert.equal(await page.locator('#simPlace').getAttribute('aria-pressed'),'true');
 await page.locator('#simClear').click();
 assert.equal(await page.locator('#simPlace').getAttribute('aria-pressed'),'false');
 await page.locator('#fit').click();
 await page.waitForTimeout(500);
 assert.equal(errors.length,0,name+' JS errors: '+errors.join(';'));
 await page.screenshot({path:'qa-artifacts/'+name+'.png',fullPage:true});
 console.log(name+' smoke test passed: 20 meshes, WebGL, view switch, layer, opacity, region');
 await context.close();
}
} finally {await browser.close();}
