import { test, expect, Browser } from '@playwright/test';
import { chromium } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { SalesforceCredentials } from "../SalesForce/SalesforceCredentials";

test('test', async ({ }) => {
  test.setTimeout(60000);

  //Launch the Browser & Navigate to the url.
  const browser: Browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  await page.goto('https://login.salesforce.com/?locale=in');

  //Enter the credentials in Required Fields.
  const salesforceCredentials = new SalesforceCredentials();
  await salesforceCredentials.login(page);

  //Click on 'App Launcher' Button and Enter 'Opportunitiees'.
  await page.getByRole('button', { name: 'App Launcher' }).click();
  await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('opportunitiees');
  await page.getByRole('option', { name: 'Opportunitiees' }).click();

  //Click on 'New' Button to Create a New Opportunity with Required Fields.
  //Enter The Opportunity Name
  let opportunityName = faker.person.fullName();
  await page.getByRole('button', { name: 'New' }).click();
  await page.waitForSelector('input[name="Amount"]');
  await page.getByRole('textbox', { name: '*Opportunity Name' }).fill(opportunityName);
  await page.getByRole('textbox', { name: '*Discount Percent' }).click();
  await page.getByRole('textbox', { name: '*Discount Percent' }).fill('44');
  await page.getByRole('textbox', { name: '*Close Date' }).click();
  await page.getByRole('button', { name: '24' }).click();
  await page.getByRole('combobox', { name: 'Stage' }).click();
  const qualificationOption = page.getByRole('option', { name: 'Qualification' });
  await expect(qualificationOption).toBeVisible({ timeout: 10000 });
  await qualificationOption.click();
  await page.getByRole('combobox', { name: 'Stage' }).press('ControlOrMeta+-');
  await page.getByRole('combobox', { name: 'Stage' }).press('ControlOrMeta+-');
  await page.getByRole('combobox', { name: 'Stage' }).press('ControlOrMeta+-');
  await page.getByRole('combobox', { name: 'Stage' }).press('ControlOrMeta+-');
  await page.getByRole('button', { name: 'Save', exact: true }).click();

  //Close the Opportunity by clicking on 'Mark Stage as Complete' & 'Closed Won'.
  await expect(page.locator('lightning-formatted-text').filter({ hasText: opportunityName })).toBeVisible();
  await page.locator("//span[@class='uiOutputText']").click();
  await expect(page.locator("//span[@class='uiOutputText']")).toBeEnabled({ timeout: 10000 });
  await page.locator("//span[@class='uiOutputText']").click();
  const markStageAsCompleted = page.locator("//span[@class='uiOutputText']");
  await expect(markStageAsCompleted).toBeEnabled({ timeout: 10000 });
  await markStageAsCompleted.click();
  await expect(markStageAsCompleted).toBeEnabled({ timeout: 10000 });
  await markStageAsCompleted.click();
  await expect(markStageAsCompleted).toBeEnabled({ timeout: 10000 });
  await markStageAsCompleted.click();
  await expect(markStageAsCompleted).toBeEnabled({ timeout: 10000 });
  await markStageAsCompleted.click();
  await expect(markStageAsCompleted).toBeEnabled({ timeout: 10000 });
  await markStageAsCompleted.click();
  // Opportunity Stage Change Tab
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Stage*').selectOption({ label: 'Closed Won' });
  await dialog.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('link', { name: 'Opportunitiees' }).click();
  await expect(page.getByRole('link', { name: opportunityName })).toBeVisible();
  await expect(page.getByTitle('Closed Won').nth(1)).toBeVisible();

  //Verify the Opportunity is Stage='Closed Won'.
  await page.getByRole('link', { name: 'Opportunitiees' }).click();
  await expect(page.getByRole('link', { name: opportunityName })).toBeVisible();
  await expect(page.getByTitle('Closed Won').nth(1)).toBeVisible();

  //Logout from the application.
  await page.getByRole('button', { name: 'View profile' }).click();
  await page.getByRole('link', { name: 'Log Out' }).click();
  
  //Close the Browser.
  await browser.close();
});