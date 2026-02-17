import { test, expect } from '@playwright/test';

test('login with environment credentials', async ({ page }) => {
  await page.goto('/');

  // Use credentials from .env file
  await page.locator('#user-name').fill(process.env.SAUCEDEMO_STANDARD_USER!);
  await page.locator('#password').fill(process.env.SAUCEDEMO_PASSWORD!);
  console.log(process.env.SAUCEDEMO_STANDARD_USER);
  console.log(process.env.SAUCEDEMO_PASSWORD);
  await page.locator('#login-button').click();

  await expect(page).toHaveURL('/inventory.html');
});
