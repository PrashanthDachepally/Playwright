import {test,Page,Browser,Locator} from '@playwright/test';
import { chromium } from '@playwright/test';


test('Codegen',async () => {
  const Browser: Browser = await chromium.launch({ headless: false });
    const page: Page = await Browser.newPage();
   await page.goto('https://login.salesforce.com/?locale=in');
  //await page.getByRole('link', { name: 'Login | Salesforce Salesforce' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('prashanthdachepally2002@wise-goat-nyzzfz.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('Prashanth@2002');
  await page.getByRole('button', { name: 'Log In' }).click();
//  await page.goto('https://wise-goat-nyzzfz-dev-ed.trailblaze.lightning.force.com/lightning/setup/SetupOneHome/home');
  await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('leads');
  await page.getByRole('option', { name: 'Leads' }).click();
  await page.getByRole('button', { name: 'New' }).click();
  await page.getByRole('textbox', { name: '*Last Name' }).click();
  await page.getByRole('textbox', { name: '*Last Name' }).fill('Iqoo');
  await page.getByRole('textbox', { name: '*Company' }).click();
  await page.getByRole('textbox', { name: '*Company' }).fill('Vivoo');
  await page.getByRole('combobox', { name: 'Lead Status' }).click();
  await page.getByLabel('New Lead').getByText('Working - Contacted').click();
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.locator('button').filter({ hasText: 'Mark Status as Complete' }).click();
  await page.locator('button').filter({ hasText: 'Mark Status as Complete' }).click();
//   await page.getByRole('button', { name: 'Convert' }).hover();
//   await page.getByRole('button', { name: 'Convert' }).click();
const convert: Locator = await page.locator("(//button[text()='Convert'])[2]");
    await convert.click();
  await page.getByRole('button', { name: 'Go to Leads' }).click();
//   await page.getByRole('link', { name: 'Accounts' }).click();
//   await page.getByRole('link', { name: 'Vivoo' }).click();
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();

  // ---------------------
  await Browser.close();
});