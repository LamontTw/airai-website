import {test,expect} from '@playwright/test';

const slowNetwork=()=>Object.defineProperty(navigator,'connection',{configurable:true,value:Object.assign(new EventTarget(),{effectiveType:'3g',downlink:1.4,saveData:false})});
const fastNetwork=()=>Object.defineProperty(navigator,'connection',{configurable:true,value:Object.assign(new EventTarget(),{effectiveType:'4g',downlink:15,saveData:false})});
const stage=(page:import('@playwright/test').Page)=>page.getByRole('region',{name:'產品'});

test.describe('AIRAI startup-oriented product stage',()=>{
 test.use({locale:'zh-TW'});
 test('first screen explains AIRAI, both direct entrances, and real proof is one scroll below',async({page})=>{
   await page.addInitScript(slowNetwork);await page.goto('/');
   await expect(page.locator('h1')).toHaveText('讓文化知識，走進日常探索。');
   await expect(page.locator('a[href="https://ask101.tw/"]')).toBeInViewport();
   await expect(page.locator('a[href="https://tarotell.tw/"]')).toBeInViewport();
   await expect(page.getByRole('button',{name:'01 Ask101'})).toHaveAttribute('aria-pressed','true');
   await expect(page.locator('video')).toHaveCount(0);
   await expect(page.locator('#tarotell picture')).toHaveCount(0);
   await expect(page.locator('#ask101 picture img')).toBeInViewport();
   await page.getByRole('link',{name:'認識產品'}).click();
   await expect(page.locator('#product-details')).toBeInViewport();
   await expect(page.getByRole('heading',{name:'Ask101 問問'})).toBeVisible();
   await expect(page.getByRole('heading',{name:'TaroTell',exact:true})).toBeVisible();
   await expect(page.locator('#product-details img')).toHaveCount(2);
   await expect(page.locator('a[href="https://ask101.tw/legal/payment"]')).toBeVisible();
   await expect(page.locator('a[href="https://tarotell.tw/daily"]')).toBeVisible();
   await expect(page.locator('a[href="https://ask101.tw/legal/business"]')).toBeVisible();
   await expect(page.locator('a[href="mailto:contact@airai.tw"]')).toBeVisible();
 });
 test('desktop tabs, arrow keys and drag switch full-screen backgrounds but preserve brand and CTA',async({page})=>{
   await page.addInitScript(slowNetwork);await page.goto('/');
   const rail=page.locator('[aria-label="左右切換產品主視覺"][tabindex="0"]');
   await page.getByRole('button',{name:'02 TaroTell'}).click();
   await expect(page.getByRole('button',{name:'02 TaroTell'})).toHaveAttribute('aria-pressed','true');
   await expect.poll(()=>rail.evaluate(el=>Math.abs(el.scrollLeft-el.clientWidth))).toBeLessThan(2);
   await expect(page.locator('#tarotell picture img')).toBeInViewport();
   await expect(page.locator('h1')).toBeInViewport();
   await expect(page.locator('a[href="https://ask101.tw/"]')).toBeInViewport();
   await expect(page.locator('a[href="https://tarotell.tw/"]')).toBeInViewport();
   await rail.focus();await page.keyboard.press('ArrowLeft');
   await expect.poll(()=>rail.evaluate(el=>el.scrollLeft)).toBeLessThan(2);
   const vp=page.viewportSize()!;
   await page.mouse.move(vp.width*.85,vp.height*.45);await page.mouse.down();await page.mouse.move(vp.width*.47,vp.height*.45,{steps:12});await page.mouse.up();
   await expect.poll(()=>rail.evaluate(el=>Math.abs(el.scrollLeft-el.clientWidth))).toBeLessThan(2);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(vp.width);
 });
 test('mobile native horizontal gesture and page-down coexist, sharp distinct portrait, no horizontal document overflow',async({page,context})=>{
   await page.setViewportSize({width:390,height:844});await page.addInitScript(slowNetwork);await page.goto('/');
   await expect(page.locator('h1')).toBeInViewport();
   const rail=page.locator('[aria-label="左右切換產品主視覺"][tabindex="0"]');
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
   const client=await context.newCDPSession(page);
   await client.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
   // Real horizontal touch gesture inside picture, outside links/tabs.
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:345,y:515}]});
   for(let i=1;i<=9;i++){
     await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:345-i*33,y:515}]});
     await page.waitForTimeout(20);
   }
   await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await expect.poll(()=>rail.evaluate(el=>Math.abs(el.scrollLeft-el.clientWidth))).toBeLessThan(2);
   await expect(page.getByRole('button',{name:'02 TaroTell'})).toHaveAttribute('aria-pressed','true');
   await expect(page.locator('#tarotell img')).toBeInViewport();
   await expect.poll(()=>page.locator('#tarotell img').evaluate((im:HTMLImageElement)=>im.complete&&im.currentSrc.includes('mobile-'))).toBe(true);
   await page.getByRole('link',{name:'認識產品'}).click();
   await expect(page.locator('#product-details')).toBeInViewport();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
 });
 test('fast connection, both silent landscape films autoplay only when active, and pause control stops movement',async({page})=>{
   await page.addInitScript(fastNetwork);
   await page.route('**/images/films/ask101-poster-v42-wide-*.avif',async route=>{await new Promise(r=>setTimeout(r,400));await route.continue();});
   await page.goto('/',{waitUntil:'domcontentloaded'});
   await expect(page.locator('video')).toHaveCount(0);
   const ask=page.locator('video[data-ambient="ask101"]');
   await expect.poll(()=>ask.evaluate((v:HTMLVideoElement)=>v.currentTime>0&&!v.paused&&v.muted&&v.videoWidth===1920),{timeout:10000}).toBe(true);
   await expect(page.locator('video[data-ambient="tarotell"]')).toHaveCount(0);
   await expect(page.locator('[data-full-film]')).toHaveCount(0);
   await page.getByRole('button',{name:'02 TaroTell'}).click();
   const taro=page.locator('video[data-ambient="tarotell"]');
   await expect.poll(()=>taro.evaluate((v:HTMLVideoElement)=>v.currentTime>0&&!v.paused&&v.muted&&v.videoWidth===1920),{timeout:10000}).toBe(true);
   await expect(ask).toHaveCount(0);
   await expect(taro).toHaveAttribute('src','/videos/tarotell-garden-v5-wide.mp4');
   await page.getByRole('button',{name:'暫停背景動態'}).click();
   await expect(page.locator('video')).toHaveCount(0);
   await page.getByRole('button',{name:'恢復背景動態'}).click();await expect(taro).toHaveCount(1);
   await page.getByRole('link',{name:'認識產品'}).click();
   await expect(page.locator('video')).toHaveCount(0);
 });
 test('reduced-motion and data-saving show posters without demanding a play action',async({page})=>{
   await page.emulateMedia({reducedMotion:'reduce'});await page.addInitScript(fastNetwork);await page.goto('/');
   await expect(page.locator('#ask101 img')).toBeInViewport();await expect(page.locator('video')).toHaveCount(0);
   await page.getByRole('button',{name:'02 TaroTell'}).click();
   await expect(page.locator('#tarotell img')).toBeInViewport();await expect(page.locator('video')).toHaveCount(0);
   await expect(page.getByRole('button',{name:/播放|恢復背景動態/})).toHaveCount(0);
 });
 test('support and archives remain real links',async({page})=>{
   await page.goto('/');
   await expect(page.getByRole('link',{name:'問問產品支援'})).toHaveAttribute('href','https://ask101.tw/legal/contact');
   await expect(page.getByRole('link',{name:'TaroTell 隱私相關聯絡資訊'})).toHaveAttribute('href','https://tarotell.tw/privacy');
   await page.getByRole('link',{name:'歷史營運公告'}).first().click();
   await expect(page).toHaveURL('/announcement');await expect(page.getByRole('heading',{level:1})).toBeVisible();
   await page.goto('/contact');await expect(page.locator('form')).toHaveCount(0);
 });
});
