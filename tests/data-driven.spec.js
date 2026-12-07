const { test, expect } = require('@playwright/test');
const { readCsv } = require('../utils/csvReader');

for (const row of readCsv('users.csv')) {
  test(`docs page mentions "${row.query}"`, async ({ page }) => {
    await page.goto('/docs/intro');
    await expect(page.locator('body')).toContainText(new RegExp(row.query, 'i'));
  });
}
