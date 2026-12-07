const { test, expect } = require('../fixtures');

test.describe('Home page (page object)', () => {
  test('navigates to installation docs', async ({ homePage }) => {
    await homePage.goto();
    await homePage.openGetStarted();
    await expect(homePage.installationHeading).toBeVisible();
  });
});
