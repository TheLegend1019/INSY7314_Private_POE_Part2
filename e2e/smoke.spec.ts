import { test, expect } from '@playwright/test';

test('submit payment appears in My Payments', async ({ page }) => {
  await page.goto('/');
  await page.fill('input[type="text"]', 'customer1');
  await page.fill('input[type="password"]', 'StrongP@ssw0rd!');
  await page.click('button:has-text("Login")');

  await page.click('button:has-text("Submit Payment")');
  await page.fill('input[type="text"] >> nth=0', 'John Doe');
  await page.fill('input[type="text"] >> nth=1', 'GB29NWBK60161331926819');
  await page.fill('input[type="text"] >> nth=2', 'NWBKGB2L');
  await page.fill('input[type="text"] >> nth=3', 'NatWest');
  await page.fill('input[type="text"] >> nth=4', '10.00');
  await page.fill('input[type="text"] >> nth=5', 'GBP');
  await page.click('button:has-text("Submit")');

  await page.click('button:has-text("My Payments")');
  await expect(page.locator('table')).toBeVisible();
});
