import { test, expect } from '@playwright/test';

test.describe('多語言功能測試', () => {
  test.use({ locale: 'zh-TW' });
  for (const [route, heading, announcement] of [
    ['/', '讓文化知識，走進日常探索。', '/announcement'],
    ['/en', 'Cultural knowledge. New ways to explore.', '/en/announcement'],
    ['/ja', '文化の知恵を、日々の探索へ。', '/ja/announcement'],
  ] as const) {
    test(`Studio homepage and archive links: ${route}`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
      await expect(page.locator('a[href="https://ask101.tw/"]')).toHaveCount(1);
      await expect(page.locator('a[href="https://tarotell.tw/"]')).toHaveCount(1);
      await expect(page.locator(`a[href="${announcement}"]`).first()).toBeVisible();
      await expect(page.locator('a[href="/en?lang=en"][hreflang="en"]')).toBeVisible();
      await expect(page.locator('a[href="/ja?lang=ja"][hreflang="ja"]')).toBeVisible();
    });
  }

  test('三語首頁與搜尋／分享 metadata 不出現團隊規模或地域定位', async ({ page }) => {
    const rejected = /一人|獨立產品工作室|個人開發者|台灣・|台灣｜|solo|one[- ]person|independent product studio|Taiwan|独立系|台湾|一人で/i;
    for (const route of ['/', '/en', '/ja']) {
      await page.goto(route);
      const visible = await page.locator('main').innerText();
      const meta = await page.locator('meta[name="description"], meta[name="keywords"], meta[property^="og:"], meta[name^="twitter:"]').evaluateAll(nodes => nodes.map(n => n.getAttribute('content') || '').join(' '));
      expect([visible, await page.title(), meta].join(' ')).not.toMatch(rejected);
    }
  });

  test('英文版子頁面路由應該正確', async ({ page }) => {
    await page.goto('/en/about');
    await expect(page).toHaveURL('/en/about');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto('/en/services');
    await expect(page).toHaveURL('/en/services');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto('/en/cases');
    await expect(page).toHaveURL('/en/cases');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // 結束營運說明頁
    await page.goto('/en/announcement');
    await expect(page).toHaveURL('/en/announcement');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('日文版子頁面路由應該正確', async ({ page }) => {
    await page.goto('/ja/about');
    await expect(page).toHaveURL('/ja/about');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto('/ja/services');
    await expect(page).toHaveURL('/ja/services');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await page.goto('/ja/cases');
    await expect(page).toHaveURL('/ja/cases');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    // 結束營運說明頁
    await page.goto('/ja/announcement');
    await expect(page).toHaveURL('/ja/announcement');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('三語結束營運說明頁皆可索引且內容正確', async ({ page }) => {
    await page.goto('/announcement');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/AIRAI/);

    await page.goto('/contact');
    await expect(page).toHaveURL('/contact');
    // /contact 路由保留，但不再有表單
    await expect(page.locator('form')).toHaveCount(0);
  });

  test('SEO meta 標籤應該根據語言正確設置', async ({ page }) => {
    // 中文版 SEO
    await page.goto('/');
    await expect(page).toHaveTitle(/AIRAI/);
    const zhDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(zhDescription).toContain('AIRAI');
    
    // 英文版 SEO
    await page.goto('/en');
    await expect(page).toHaveTitle(/AIRAI/);
    const enDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(enDescription).toContain('AIRAI');
    
    // 日文版 SEO
    await page.goto('/ja');
    await expect(page).toHaveTitle(/AIRAI/);
    const jaDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(jaDescription).toContain('AIRAI');
  });

  test('hreflang 標籤應該正確設置', async ({ page }) => {
    await page.goto('/');

    // 由各頁 metadata.alternates 輸出，格式為 zh-TW / en-US / ja-JP
    await expect(page.locator('link[hreflang="zh-TW"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="en-US"]')).toHaveCount(1);
    await expect(page.locator('link[hreflang="ja-JP"]')).toHaveCount(1);
  });

  test('canonical 標籤應該指向自身', async ({ page }) => {
    await page.goto('/announcement');
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute('href');
    expect(canonical).toContain('/announcement');
  });

  test('footer preserves language-specific archives', async ({ page }) => {
    for (const prefix of ['', '/en', '/ja']) {
      await page.goto(prefix || '/');
      await expect(page.locator('footer')).toContainText('AIRAI');
      await expect(page.locator(`footer a[href="${prefix}/privacy"]`)).toBeVisible();
      await expect(page.locator(`footer a[href="${prefix}/terms"]`)).toBeVisible();
    }
  });
});


test.describe('explicit homepage language selection', () => {
  test.use({ locale: 'en-US' });

  test('switches to Chinese and preserves it after reload and archive navigation', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/en');
    await page.getByRole('link', { name: '中', exact: true }).click();
    await expect(page).toHaveURL('/');
    await expect(page.locator('main h1')).toHaveText('讓文化知識，走進日常探索。');
    await page.reload();
    await expect(page.locator('main h1')).toHaveText('讓文化知識，走進日常探索。');
    await page.locator('footer a[href="/privacy"]').click();
    await expect(page).toHaveURL('/privacy');
    await page.goto('/');
    await expect(page.locator('main h1')).toHaveText('讓文化知識，走進日常探索。');
    await page.getByRole('link', { name: '日', exact: true }).click();
    await expect(page).toHaveURL('/ja');
    await page.goto('/');
    await expect(page).toHaveURL('/ja');
    await page.getByRole('link', { name: 'EN', exact: true }).click();
    await expect(page).toHaveURL('/en');
  });
});
