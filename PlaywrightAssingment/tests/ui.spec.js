// @ts-check
import { test, expect } from '@playwright/test';
import fs from 'fs';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  const title = await page.title();
  const passed = title.includes('Playwright');
  fs.writeFileSync('test-result.txt', passed ? 'PASS' : 'FAIL');
  expect(passed).toBe(true);

});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('uses previous test outcome', async () => {
  const result = fs.readFileSync('test-result.txt', 'utf-8');
  expect(result).toBe('PASS');
});
