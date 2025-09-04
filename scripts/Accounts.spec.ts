import {test, Browser, Page} from '@playwright/test';
import { chromium } from '@playwright/test';

test('SampleAccounts',async()=>{
 const Browser: Browser = await chromium.launch({ headless: false });
const page: Page = await Browser.newPage();
  await page.goto('https://login.salesforce.com/?locale=in');
  await page.getByRole('textbox', { name: 'Username' }).fill('prashanthdachepally2002@wise-goat-nyzzfz.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Prashanth@2002');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('account');
  await page.getByRole('option', { name: 'Accounts' }).click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();
});