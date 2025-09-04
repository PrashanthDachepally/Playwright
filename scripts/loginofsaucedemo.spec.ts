import {test,expect,Browser,Page, Locator} from '@playwright/test';
import {chromium,firefox} from 'playwright';

test('Login_of_saucedemo', async() => {
    const browser:Browser = await firefox.launch();
    const page:Page = await browser.newPage();
    await page.goto('https://www.saucedemo.com/');

    // Locators for the login elements
    const usernameInput: Locator= await page.locator('#user-name');
    const passwordInput: Locator=await page.locator('#password');
    const loginButton: Locator=await page.locator('#login-button');
    const hamburgerMenu: Locator=await page.locator('#react-burger-menu-btn');
    const logoutButton: Locator=await page.locator('#logout_sidebar_link');

    await usernameInput.fill('standard_user');
    await passwordInput.fill('secret_sauce');
    await loginButton.click();
    await hamburgerMenu.click();
    await logoutButton.click();

    await page.screenshot({ path: '.\\Screenshot\\SaucedemoPage.png' })
    await page.close();
    await browser.close();
})