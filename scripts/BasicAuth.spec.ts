import {test,Page,expect,Browser,Locator} from '@playwright/test';
import { chromium } from '@playwright/test';

test('BasicAuthTest',async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://login.salesforce.com/?locale=in');
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('prashanthdachepally2002@wise-goat-nyzzfz.com');
//   await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Prashanth@2002');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.goto('https://wise-goat-nyzzfz-dev-ed.trailblaze.lightning.force.com/lightning/setup/SetupOneHome/home');
  await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('account');
  await page.getByRole('option', { name: 'Accounts' }).click();
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();

  // ---------------------
  await context.close();
  await browser.close();
});

