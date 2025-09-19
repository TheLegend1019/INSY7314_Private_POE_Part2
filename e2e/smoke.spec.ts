import { test, expect } from '@playwright/test';

test('submit payment appears in My Payments', async ({ page }) => {
  await page.goto('/');
  await page.fill('input[type="text"]:below(:text("Username")) >> nth=0', 'customer1');
  await page.fill('input[type="password"]', 'StrongP@ssw0rd!');
  await page.click('button:has-text("Login")');

  await page.click('button:has-text("Submit Payment")');
  await page.fill('label:has-text("beneficiaryName") + input', 'John Doe');
  await page.fill('label:has-text("accountNumber") + input', 'GB29NWBK60161331926819');
  await page.fill('label:has-text("swift") + input', 'NWBKGB2L');
  await page.fill('label:has-text("bankName") + input', 'NatWest');
  await page.fill('label:has-text("amount") + input', '10.00');
  await page.fill('label:has-text("currency") + input', 'GBP');
  await page.click('button:has-text("Submit")');

  await page.click('button:has-text("My Payments")');
  await expect(page.locator('table')).toBeVisible();
  await expect(page.locator('tbody')).toContainText('John Doe');
});
