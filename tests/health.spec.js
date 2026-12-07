const { test, expect } = require('@playwright/test');

test('home page has no console errors or failed requests', async ({ page }) => {
  const errors = [];
  const failed = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => failed.push(r.url()));
  await page.goto('/', { waitUntil: 'load' });
  expect(errors).toEqual([]);
  expect(failed.filter((u) => u.startsWith('https://playwright.dev'))).toEqual([]);
});

test('internal links on home page are not broken', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('a[href^="/"]')
    .evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))].slice(0, 15));
  for (const href of hrefs) {
    const res = await request.get(new URL(href, page.url()).toString());
    expect(res.status(), href).toBeLessThan(400);
  }
});
