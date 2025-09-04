import { test, Page, Browser, Locator } from '@playwright/test';
import { chromium } from '@playwright/test';


test('Codegen', async () => {
    const Browser: Browser = await chromium.launch({ headless: false });
    const page: Page = await Browser.newPage();
    await page.goto('https://login.salesforce.com/?locale=in');
    //await page.getByRole('link', { name: 'Login | Salesforce Salesforce' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('manasa@playwright.io');
    await page.getByRole('textbox', { name: 'Password' }).fill("Test@123");
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.waitForTimeout(3000);
    //  await page.goto('https://wise-goat-nyzzfz-dev-ed.trailblaze.lightning.force.com/lightning/setup/SetupOneHome/home');
    await page.getByRole('button', { name: 'App Launcher' }).click();
    await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('Accounts');
    await page.locator('//a[@id="Account"]//b[contains(text(),"Accounts")]').click();
    await page.locator("a[title='New Lead WOmail'] slot span").click();
    await page.locator("//a[@id='detailTab__item']").click();
    const phoneNumber = await page.locator("//div[@data-target-selection-name='sfdc:RecordField.Account.Phone']//span[@class='test-id__field-value slds-form-element__static slds-grow word-break-ie11']");
    if (await phoneNumber.isVisible()) {
        console.log(await phoneNumber.textContent());
        console.log("Phone");
    }
    else {
        const res = await page.locator("//div[@data-target-selection-name='sfdc:RecordField.Account.Phone']//div[@class='slds-form-element__control']").textContent();
        console.log(res);
        console.log("No Value");
        await page.waitForTimeout(5000);
    }
});