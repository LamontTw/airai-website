import { test, expect } from '@playwright/test';

test.describe('AIRAI Studio homepage', () => {
  test.use({ locale: 'zh-TW' });

  test('presents two public products and studio contact', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/AIRAI Studio/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('把 AI 做成');
    await expect(page.getByRole('heading', { name: '問問 Ask101' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'TaroTell' })).toBeVisible();
    await expect(page.locator('a[href="https://ask101.tw"]')).toHaveCount(2);
    await expect(page.locator('a[href="https://tarotell.tw"]')).toHaveCount(2);
    await expect(page.locator('a[href="mailto:contact@airai.tw"]')).toHaveCount(2);
    await page.getByRole('link', { name: '探索產品', exact: true }).first().click();
    await expect(page).toHaveURL(/#products$/);
  });

  test('preserves the old closure announcement and no consultation form', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText(/不代表恢復原企業服務/)).toBeVisible();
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
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  });
});
