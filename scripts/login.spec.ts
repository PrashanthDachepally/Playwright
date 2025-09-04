import { test, expect } from '@playwright/test';
import { chromium, Browser, firefox,webkit } from 'playwright';

test('Login to Saucedemo', async ({ page }) => {
  const browser: Browser = await chromium.launch({ headless: false });
  // Navigate to the site
  await page.goto('https://www.saucedemo.com/');

  // Fill username and password
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  // Click login
  await page.locator('#login-button').click();

  // Assertion
  await expect(page.locator('.title')).toHaveText('Products');

  // Screenshot with timestamp
  // const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({ path: `./Screenshot/login.png` });
});
