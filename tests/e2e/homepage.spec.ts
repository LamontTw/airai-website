import { test, expect } from '@playwright/test';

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
    await page.goto('/');
    await expect(page.locator('main h1')).toContainText('AI 產品與數位體驗');
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('img[src*="ask101-poster"]')).toBeVisible();
    await expect(page.locator('#tarotell picture')).toHaveCount(0);
    await expect.poll(() => page.locator('#ask101 video[data-ambient]').evaluate((v: HTMLVideoElement)=>!v.paused && v.videoHeight===1280 && v.currentTime>0)).toBe(true);
    await page.locator('#tarotell').scrollIntoViewIfNeeded();
    await expect(page.locator('#tarotell picture img')).toBeVisible();
    await page.locator('#ask101').scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    expect(await page.locator('#ask101').evaluate(el => el.getBoundingClientRect().width)).toBe(390);
    await expect(page.locator('#ask101').getByRole('button', { name: /完整放映/ })).toBeInViewport();
  });

  test('desktop key art loads without video; explicit ambient and complete films play on request', async ({ page }) => {
    await page.goto('/');
    const askAmbient = page.locator('video[data-ambient="ask101"]');
    await expect(page.locator('#ask101 picture img')).toBeVisible();
    await expect.poll(() => page.locator('#ask101 picture img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThanOrEqual(1400);
    await expect(askAmbient).toHaveCount(0);
    await expect(page.locator('#tarotell picture')).toHaveCount(0);
    await page.locator('#ask101').getByRole('button',{name:'播放背景影片'}).click();
    await expect(askAmbient).toHaveCount(1);
    await expect(askAmbient).toHaveAttribute('src','/videos/ask101-ambient-hd-wide.mp4');
    await expect.poll(() => askAmbient.evaluate((video: HTMLVideoElement) => !video.paused && video.muted && video.currentTime > 0)).toBe(true);
    await expect(page.locator('video[data-ambient="tarotell"]')).toHaveCount(0);
    await expect(page.locator('video[data-full-film]')).toHaveCount(0);
    const fullFilms = [
      ['ask101', 'Ask101 問問 · 完整放映', '/videos/ask101-yunkai-rain-web.mp4'],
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
      await expect.poll(() => screening.locator('video').evaluate((v: HTMLVideoElement) => v.duration)).toBeGreaterThan(59);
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
