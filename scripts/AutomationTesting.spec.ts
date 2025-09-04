import { test,expect, Page,Browser,Locator} from '@playwright/test';
import { chromium } from '@playwright/test';

test('AutomationTestingLocators',async({}) =>{
    // Launch the browser
    const Browser: Browser = await chromium.launch({ headless: false });
    const Page: Page = await Browser.newPage();
    // Navigate to the website
    await Page.goto('https://testautomationpractice.blogspot.com/');
    expect(await Page.title()).toBe('Automation Testing Practice');
    console.log('Navigated to Automation Testing Practice page');
    //Interaction With Elements using Locators
    await Page.locator('id=name').fill('RaagviTech');
    await Page.waitForTimeout(3000);
    await Page.locator('id=email').fill('raagvitech@example.com');
    await Page.waitForTimeout(3000);
    const phoneInput: Locator =await Page.locator('id=phone');
    await phoneInput.hover();
    await phoneInput.fill('1234567890');
    await Page.waitForTimeout(3000);
    const adress:Locator=await Page.locator('id=textarea');
    await adress.hover();
    await adress.fill('This is a test Address');
    await Page.waitForTimeout(3000);    
    await Page.locator('id=male').click();
    await Page.waitForTimeout(3000);
    let num: number = 3;
    for (num; num <=10; num+=2) {
        await Page.locator(`xpath=(//input[@class="form-check-input"])[${num}]`).click();
    }
    await Page.close();
    await Browser.close();
});