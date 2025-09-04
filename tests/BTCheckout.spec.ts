import { SalesforceLogin_NavigationToApp } from "../src/SalesforceLogin_Nav_ToApp.spec";
import { test, Page, expect, Browser } from 'playwright/test';
import { chromium } from 'playwright';
import { faker } from "@faker-js/faker";

test('test', async ({ context }) => {
    test.setTimeout(60000);
    //await SalesforceLogin_NavigationToApp();
    const browser: Browser = await chromium.launch({ headless: false });
    const page: Page = await browser.newPage();
    let page1:Page ;
    await page.goto('https://login.salesforce.com/?locale=in');
    //await page.getByRole('link', { name: 'Login | Salesforce Salesforce' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('manasa@playwright.io');
    await page.getByRole('textbox', { name: 'Password' }).fill('Test@123');
    await page.getByRole('button', { name: 'Log In' }).click();
    //  await page.goto('https://wise-goat-nyzzfz-dev-ed.trailblaze.lightning.force.com/lightning/setup/SetupOneHome/home');
    await page.getByRole('button', { name: 'App Launcher' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('combobox', { name: 'Search apps and items...' }).fill('Events (Admin)');
    await page.waitForLoadState('domcontentloaded');
    await page.locator("//b[text()='Events (Admin)']").click();
    await page.locator("//span[text()='Events']").click();
    await page.locator("//span[contains(text(),'Flavors & Friends: A Food Fiesta!')]").click();
    const EV_URL = await page.locator("//span[text()='Event Page URL']//../following-sibling::div//span//slot//lightning-formatted-url");
    const Ev_Url_Content: any = await EV_URL.textContent();
    if (Ev_Url_Content?.includes("https://staging.events")) {
        await EV_URL.click();
        console.log("Event URL is correct and clicked on the URL");
    }
    else {
        console.log("Event URL is " + Ev_Url_Content);
        var New_EV_URL = Ev_Url_Content.replace("events", "staging.events");
        page1 = await context.newPage();
        await page1.goto(New_EV_URL);
    }
    await page1.waitForLoadState('domcontentloaded');
    await page1.getByRole('button', { name: 'Get Ticket' }).click();
    await page1.getByRole('button', { name: ' Continue ' }).click();
    const FirstName = faker.person.firstName();
    const LastName = faker.person.lastName();
    const Email = faker.internet.email();
    await page1.getByRole('textbox', { name: 'firstName' }).fill(FirstName);
    await page1.getByRole('textbox', { name: 'lastName' }).fill(LastName);
    await page1.getByRole('textbox', { name: 'email' }).fill(Email);
    await page1.getByRole('button', { name: ' Continue ' }).click();
    //for Session 1
    await page1.locator("//div[text()='Welcome Bites & Beats']/following-sibling::div//button").click();
    //for Session 2
    await page1.locator("//div[text()='Chef’s Table Live Demo']/following-sibling::div//button").click();
    await page1.getByRole('button', { name: ' Continue ' }).click();
    await expect(page1.locator("//input[@id='firstName']")).toHaveValue(FirstName);
    await expect(page1.locator("//input[@id='lastName']")).toHaveValue(LastName);
    await expect(page1.locator("//input[@id='email']")).toHaveValue(Email);
    await page1.getByRole('button', { name: ' Pay $20.00 ' }).click();
    // Place Your Order and Confirmation
    await page1.getByRole('button', { name: 'Place Your Order' }).click();
    console.log("Event Registration is successful with " + FirstName + " " + LastName + " " + Email);
    await page1.getByText(' Reservation Confirmed! ').waitFor();
    await page1.close();
    await page.getByTitle("Event Registration Submissions").click();

    await page.close();
});