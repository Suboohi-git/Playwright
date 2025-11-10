const { test, expect } = require('@playwright/test');

test.skip('basic test - webpage loads correctly', async ({ page }) => {
    await page.goto('https://www.w3schools.com/css/default.asp');
    await expect(page).toHaveTitle('CSS Tutorial');
});