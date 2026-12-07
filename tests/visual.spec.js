const { test, expect } = require('@playwright/test');

// Create/refresh baselines with: npm run test:update-snapshots
test('home page header visual snapshot @visual', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('nav').first()).toHaveScreenshot('nav.png', {
    maxDiffPixelRatio: 0.05,
  });
});
