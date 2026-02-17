import { test, expect } from '@playwright/test';

test('login with environment credentials', async ({ page }) => {
  await page.goto('/');

  // Use credentials from .env file
  await page.locator('#user-name').fill(process.env.TEST_USERNAME!);
  await page.locator('#password').fill(process.env.TEST_PASSWORD!);
  console.log(process.env.TEST_USERNAME);
  console.log(process.env.TEST_PASSWORD);
  await page.locator('#login-button').click();

  await expect(page).toHaveURL('/inventory.html');
});
