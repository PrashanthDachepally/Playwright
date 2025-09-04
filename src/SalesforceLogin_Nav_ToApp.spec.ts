import { Page, Browser } from '@playwright/test';
import { chromium } from '@playwright/test';


export async function SalesforceLogin_NavigationToApp(): Promise<void> {
  const Browser: Browser = await chromium.launch({ headless: false });
  const page: Page = await Browser.newPage();
  await page.goto('https://login.salesforce.com/?locale=in');
  //await page.getByRole('link', { name: 'Login | Salesforce Salesforce' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('manasa@playwright.io');
  await page.getByRole('textbox', { name: 'Password' }).fill('Test@123');
  await page.getByRole('button', { name: 'Log In' }).click();
  //  await page.goto('https://wise-goat-nyzzfz-dev-ed.trailblaze.lightning.force.com/lightning/setup/SetupOneHome/home');
  await page.waitForLoadState('domcontentloaded');
  await page.getByRole('button', { name: 'App Launcher' }).click();   
}