import { test, expect } from '@playwright/test';

test.describe('AIRAI product homepage', () => {
  test.use({ locale: 'zh-TW' });

  test('presents two public products and studio contact', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AIRAI/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('AI 產品與數位體驗');
    await expect(page.getByRole('heading', { name: 'Ask101 問問' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('a[href="https://ask101.tw/"]')).toHaveCount(2);
    await expect(page.locator('a[href="https://tarotell.tw/"]')).toHaveCount(2);
    await expect(page.locator('a[href="mailto:contact@airai.tw"]')).toHaveCount(1);
    await page.getByRole('link', { name: '探索產品', exact: true }).first().click();
    await expect(page).toHaveURL(/#products$/);
  });

  test('preserves the old closure announcement and no consultation form', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: '問問產品支援' })).toHaveAttribute('href','https://ask101.tw/legal/contact');
    await expect(page.getByRole('link', { name: 'TaroTell 隱私相關聯絡資訊' })).toHaveAttribute('href','https://tarotell.tw/privacy');
    await page.getByRole('link', { name: '歷史營運公告' }).first().click();
    await expect(page).toHaveURL('/announcement');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.goto('/contact');
    await expect(page.locator('form')).toHaveCount(0);
  });

  test('mobile homepage has no horizontal overflow and links are visible', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('img[src*="ask101-home"]')).toBeVisible();
    await expect(page.locator('img[src*="tarotell-home"]')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});


test.describe('brand films', () => {
  test.use({ locale: 'zh-TW' });
  test('brand films load only on request and close without leaving a playing video', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('video')).toHaveCount(0);
  const films = [
    ['Ask101 問問 · 觀看品牌影片', '/videos/ask101-yunkai-rain-web.mp4'],
    ['TaroTell · 觀看品牌影片', '/videos/tarotell-moon-star-sun-web.mp4'],
  ] as const;
  for (const [name, src] of films) {
    await page.getByRole('button', { name, exact: true }).click();
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await expect(modal.locator('video')).toHaveAttribute('src', src);
    await expect(modal.locator('video')).toHaveAttribute('playsinline', '');
    await expect(modal.locator('video')).toHaveAttribute('controls', '');
    await modal.getByRole('button', { name: '關閉影片' }).click();
    await expect(page.locator('video')).toHaveCount(0);
    await expect(page.getByRole('button', { name, exact: true })).toBeFocused();
  }
});
});
