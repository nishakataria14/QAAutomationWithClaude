const { test, expect } = require('@playwright/test');

test('home page loads within performance budget @perf', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });
  const timing = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    return {
      domContentLoaded: nav.domContentLoadedEventEnd,
      load: nav.loadEventEnd,
      transferSize: nav.transferSize,
    };
  });
  test.info().annotations.push({ type: 'timing', description: JSON.stringify(timing) });
  expect(timing.domContentLoaded).toBeLessThan(5000);
  expect(timing.load).toBeLessThan(10000);
});
