import { test, expect, Page, Locator, Browser } from "playwright/test";
import { chromium, firefox } from "playwright";

test('Login to Salesforce', async ({ }) => {
    const browser: Browser = await chromium.launch({ headless: false});

    //Browser1
    const browser1 = await browser.newContext();
    const page1: Page = await browser1.newPage();
    await page1.goto('https://login.salesforce.com/');
    console.log('Navigated to Salesforce login page');

    // //Browser2
    // const browser2 = await browser.newContext();
    // const page2: Page = await browser2.newPage();
    // await page2.goto('https://login.salesforce.com/');
    // console.log('Navigated to Salesforce login page');



    // locate username,password & login button fields
    const usernameInput: Locator = page1.locator('#username');
    const passwordInput: Locator = page1.locator('#password');
    const loginButton: Locator = page1.locator('#Login');
    //fill username, password & click login button
    await usernameInput.fill('prashanthdachepally2002@wise-goat-nyzzfz.com');
    await passwordInput.fill('Prashanth@2002')
    console.log('Entered username and password');
    // await Promise.all([
    //     page1.waitForNavigation({ waitUntil: 'networkidle' }),
     await   loginButton.click()
    // ]);
    //navigate to leads
    const applauncherButton: Locator = page1.locator("//span[text()='App Launcher']");
    await applauncherButton.click();
    console.log('Clicked on App Launcher');
    // Wait for App Launcher dialog and fill the search box
    const appLauncherSearchInput: Locator = page1.locator('input[placeholder="Search apps and items..."]');
    await appLauncherSearchInput.waitFor({ state: 'visible', timeout: 10000 });
    await appLauncherSearchInput.fill('Leads');
    const leadsButton: Locator = page1.locator("//b[text()='Leads']");
    await leadsButton.click();
    console.log('Clicked on Leads');
    //Click on new_Lead button
    const newLeadButton = page1.locator("//div[text()='New']");
  
    await newLeadButton.click();

    //Enter the Details & Save the Lead
    await page1.locator('input[placeholder="First Name"]').waitFor({ state: 'visible', timeout: 10000 });
    await page1.locator('input[placeholder="First Name"]').fill('Dell');
    await page1.locator('input[placeholder="Last Name"]').fill('Inspiron');
    await page1.locator('//label[text()="Company"]/following::input[1]').fill('InsertF@ Inc.');
    await page1.locator("(//input[@class='slds-input'])[2]").fill('234156786');
    await page1.locator("(//input[@class='slds-input'])[9]").fill('DellInspiron@example.com');
    const saveButton = page1.locator("//button[text()='Save']");
    await saveButton.waitFor({ state: 'visible', timeout: 10000 });
    await saveButton.click();
    console.log('Entered new lead Details');

    //Verify lead is created
    const SuccessMessage: Locator = await page1.locator("//div[@class='slds-theme--success slds-notify--toast slds-notify slds-notify--toast forceToastMessage']");
    await expect(SuccessMessage).toContainText('created.');
    console.log('Lead created successfully');
    const status: Locator = await page1.locator("//span[text()='Mark Status as Complete']")

    //Lead Conversion
    for (let i = 0; i < 3; i++) {
        status.click();
        await page1.waitForTimeout(3000);
        console.log(`Status changed Successfully ${i + 1}`);
    }
    const convert: Locator = await page1.locator("(//button[text()='Convert'])[2]");
    await convert.click();
    await page1.locator("//button[text()='Go to Leads']").click();
    console.log('Lead converted successfully');
    //logout
    await page1.locator("(//span[@class='uiImage'])[1]").click();
    await page1.screenshot({ path: './/Screenshot//PrashanthOrgScreenshot.png' });
    //await page1.locator("//a[text()='Log Out']").click();
await page1.waitForSelector("//a[normalize-space(text())='Log Out']", { state: 'visible', timeout: 10000 });

// Click Log Out
await page1.locator("//a[normalize-space(text())='Log Out']").click();



    // // locate username,password & login button fields
    // const usernameInput2: Locator = page2.locator('#username');
    // const passwordInput2: Locator = page2.locator('#password');
    // const loginButton2: Locator = page2.locator('#Login');
    // //fill username, password & click login button
    // await usernameInput2.fill('akash.katla@raagvitech.com');
    // await passwordInput2.fill('Raagvi@123')
    // console.log('Entered username and password');
    // await loginButton2.click();
    // //navigate to leads
    // const applauncherButton1: Locator = page2.locator('.slds-icon-waffle');
    // await applauncherButton1.click();
    // console.log('Clicked on App Launcher');
    // // Wait for App Launcher dialog and fill the search box
    // const appLauncherSearchInput2: Locator = page2.locator('input[placeholder="Search apps and items..."]');
    // await appLauncherSearchInput2.fill('Leads');
    // await appLauncherSearchInput2.press('Enter');
    // // Wait for the Leads item to appear and click it
    // await page2.waitForSelector("//b[text()='Leads']");
    // await page2.locator("//b[text()='Leads']").click();
    // //Click on new_Lead button
    // await page2.locator("//div[text()='New']").click();
    // //Enter the Details & Save the Lead
    // await page2.locator('input[placeholder="First Name"]').fill('Dell');
    // await page2.locator('input[placeholder="Last Name"]').fill('Inspiron');
    // await page2.locator('//label[text()="Company"]/following::input[1]').fill('Prstscr Inc.');
    // await page2.locator("(//input[@class='slds-input'])[2]").fill('234156786');
    // await page2.locator("(//input[@class='slds-input'])[9]").fill('DellInspiron@example.com');
    // await page2.locator("//button[text()='Save']").click();
    // console.log('Entered new lead Details');
    // //verify lead is created
    // const message2: Locator = await page2.locator("//div[@class='slds-theme--success slds-notify--toast slds-notify slds-notify--toast forceToastMessage']");
    // await expect(message2).toContainText('created.');
    // console.log('Lead created successfully');
    // const status2: Locator = await page2.locator("//span[text()='Mark Status as Complete']");
    // //Lead Conversion
    // for (let i = 0; i < 3; i++) {
    //     status2.click();
    //     await page2.waitForTimeout(3000);
    //     console.log(`Status changed Successfully ${i + 1}`);
    // }
    // const convert2: Locator = await page2.locator("(//button[text()='Convert'])[2]");
    // await convert2.click();
    // await page2.locator("//button[text()='Go to Leads']").click();
    // console.log('Lead converted successfully');
    // //logout
    // await page2.locator("(//span[@class='uiImage'])[1]").click();
    // await page2.screenshot({ path: '.\\Screenshot\\AkashOrgScreenshot.png' });
    // await page2.locator("//a[text()='Log Out']").click();

}
);
