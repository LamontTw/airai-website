import { test, expect } from '@playwright/test';

const slowNetwork = () => {
  const c = Object.assign(new EventTarget(), {effectiveType:'3g',downlink:1.4,saveData:false});
  Object.defineProperty(navigator, 'connection', { configurable:true, value:c });
};
test.describe('AIRAI cinematic homepage', () => {
  test.use({ locale: 'zh-TW' });

  test('presents two independent full-screen product chapters and contact', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AIRAI/);
    await expect(page.locator('main h1')).toContainText('AI 產品與數位體驗');
    await expect(page.getByRole('heading', { name: 'Ask101 問問' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('a[href="https://ask101.tw/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://tarotell.tw/"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://ask101.tw/divination"]')).toHaveCount(1);
    await expect(page.locator('a[href="https://tarotell.tw/daily"]')).toHaveCount(1);
    await expect(page.locator('a[href="mailto:contact@airai.tw"]')).toHaveCount(1);
    const viewport = page.viewportSize()!;
    expect(await page.locator('#ask101').evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(viewport.height - 1);
    await page.getByRole('navigation', { name: '主選單' }).getByRole('link', { name: 'TaroTell', exact: true }).click();
    await expect(page).toHaveURL(/#tarotell$/);
  });

  test('preserves support and historical pages', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: '問問產品支援' })).toHaveAttribute('href','https://ask101.tw/legal/contact');
    await expect(page.getByRole('link', { name: 'TaroTell 隱私相關聯絡資訊' })).toHaveAttribute('href','https://tarotell.tw/privacy');
    await page.getByRole('link', { name: '歷史營運公告' }).first().click();
    await expect(page).toHaveURL('/announcement');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goto('/contact');
    await expect(page.locator('form')).toHaveCount(0);
  });

  test('mobile homepage has full-bleed portrait posters and no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(slowNetwork);
    await page.goto('/');
    await expect(page.locator('main h1')).toContainText('AI 產品與數位體驗');
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('img[src*="ask101-poster"]')).toBeVisible();
    await expect(page.locator('#tarotell picture')).toHaveCount(0);
    await expect(page.locator('#ask101 video[data-ambient]')).toHaveCount(0);
    await page.locator('#ask101').getByRole('button',{name:'播放背景影片'}).click();
    await expect.poll(() => page.locator('#ask101 video[data-ambient]').evaluate((v: HTMLVideoElement)=>!v.paused && v.videoHeight===1920 && v.currentTime>0)).toBe(true);
    await page.locator('#tarotell').scrollIntoViewIfNeeded();
    await expect(page.locator('#tarotell picture img')).toBeVisible();
    await page.locator('#ask101').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    expect(await page.locator('#ask101').evaluate(el => el.getBoundingClientRect().width)).toBe(390);
    await expect(page.locator('#ask101').getByRole('button', { name: /完整放映/ })).toBeInViewport();
  });

  test('slow desktop loads key art without video; explicit ambient and complete films play on request', async ({ page }) => {
    await page.addInitScript(slowNetwork);
    await page.goto('/');
    const askAmbient = page.locator('video[data-ambient="ask101"]');
    await expect(page.locator('#ask101 picture img')).toBeVisible();
    await expect.poll(() => page.locator('#ask101 picture img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth >= 1200 && /ask101-poster-v42-wide-(1440|2560)\.avif/.test(img.currentSrc))).toBe(true);
    await expect(askAmbient).toHaveCount(0);
    await expect(page.locator('#tarotell picture')).toHaveCount(0);
    await page.locator('#ask101').getByRole('button',{name:'播放背景影片'}).click();
    await expect(askAmbient).toHaveCount(1);
    await expect(askAmbient).toHaveAttribute('src','/videos/ask101-yunkai-v42-hero-wide.mp4');
    await expect.poll(() => askAmbient.evaluate((video: HTMLVideoElement) => !video.paused && video.muted && video.currentTime > 0)).toBe(true);
    await expect(page.locator('video[data-ambient="tarotell"]')).toHaveCount(0);
    await expect(page.locator('video[data-full-film]')).toHaveCount(0);
    const fullFilms = [
      ['ask101', 'Ask101 問問 · 完整放映', '/videos/ask101-yunkai-v42-showcase-21s.mp4'],
      ['tarotell', 'TaroTell · 完整放映', '/videos/tarotell-moon-star-sun-web.mp4'],
    ] as const;
    for (const [id, name, src] of fullFilms) {
      const chapter = page.locator('#' + id);
      await chapter.getByRole('button', { name, exact: true }).click();
      const screening = chapter.locator('[data-screening]');
      await expect(screening).toBeVisible();
      await expect(screening.locator('video')).toHaveAttribute('src', src);
      await expect(screening.locator('video')).toHaveAttribute('playsinline', '');
      await expect(screening.locator('video')).toHaveAttribute('controls', '');
      await expect(chapter.locator('video[data-ambient]')).toHaveCount(0);
      const duration = id === 'ask101' ? 21 : 60;
      await expect.poll(() => screening.locator('video').evaluate((v: HTMLVideoElement, expected) => Math.abs(v.duration-expected),duration)).toBeLessThan(.16);
      if (id === 'ask101') await expect.poll(() => screening.locator('video').evaluate((v: HTMLVideoElement) => v.videoWidth)).toBe(1920);
      await expect.poll(() => screening.locator('video').evaluate((v: HTMLVideoElement) => !v.paused && !v.muted && v.currentTime > 0.15)).toBe(true);
      await screening.getByRole('button', { name: '關閉影片' }).click();
      await expect(page.locator('video[data-full-film]')).toHaveCount(0);
      await expect(chapter.getByRole('button', { name, exact: true })).toBeFocused();
    }
    await expect.poll(() => askAmbient.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
    const tarotAmbient = page.locator('video[data-ambient="tarotell"]');
    await expect(tarotAmbient).toHaveCount(0);
    await page.locator('#tarotell').getByRole('button',{name:'播放背景影片'}).click();
    await expect(tarotAmbient).toHaveAttribute('src','/videos/tarotell-ambient-hd-wide.mp4');
    await expect.poll(() => tarotAmbient.evaluate((video: HTMLVideoElement) => !video.paused && video.muted && video.currentTime > 0)).toBe(true);
    await page.locator('#tarotell').getByRole('button',{name:'暫停背景影片'}).click();
    await expect.poll(() => tarotAmbient.evaluate((video: HTMLVideoElement) => video.paused)).toBe(true);
  });

  test('native desktop ambient starts after sharp poster, with no showcase prefetch', async ({page}) => {
    await page.addInitScript(() => {
      const c = Object.assign(new EventTarget(), {effectiveType:'4g',downlink:12,saveData:false});
      Object.defineProperty(navigator,'connection',{configurable:true,value:c});
    });
    await page.route('**/images/films/ask101-poster-v42-wide*',async route => {
      await new Promise(r=>setTimeout(r,400));
      await route.continue();
    });
    await page.goto('/',{waitUntil:'domcontentloaded'});
    const native = page.locator('video[data-ambient="ask101"]');
    await expect(native).toHaveCount(0);
    await expect.poll(()=>page.locator('#ask101 picture img').evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>=1200&&/ask101-poster-v42-wide-(1440|2560)\.avif/.test(img.currentSrc))).toBe(true);
    await expect.poll(()=>native.evaluate((v:HTMLVideoElement)=>v.currentTime>0&&!v.paused&&v.muted)).toBe(true);
    await expect(native).toHaveAttribute('src','/videos/ask101-yunkai-v42-hero-wide.mp4');
    await expect(page.locator('video[data-full-film]')).toHaveCount(0);
    await expect(page.locator('#tarotell picture')).toHaveCount(0);
    await page.locator('#ask101').getByRole('button',{name:'暫停背景影片'}).click();
    await expect.poll(()=>native.evaluate((v:HTMLVideoElement)=>v.paused)).toBe(true);
  });

  test('reduced-motion visitor sees posters and can opt into motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('video')).toHaveCount(0);
    await expect(page.locator('#ask101 img')).toBeVisible();
    await page.locator('#ask101').getByRole('button', { name: '播放背景影片' }).click();
    await expect(page.locator('video[data-ambient="ask101"]')).toHaveCount(1);
    await expect.poll(() => page.locator('video[data-ambient="ask101"]').evaluate((v: HTMLVideoElement)=>v.currentTime > 0 && !v.paused)).toBe(true);
  });
});
