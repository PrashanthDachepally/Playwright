"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
(async () => {
    // Launch browser
    const browser = await playwright_1.chromium.launch({ headless: false });
    const page = await browser.newPage();
    // Navigate to Google
    await page.goto('https://www.google.com');
    // Search for RaagviTech  
    await page.fill('textarea[name="q"]', 'RaagviTech');
    await page.keyboard.press('Enter');
    // Wait for results
    await page.waitForSelector('#search');
    // Print title
    console.log('Page title after search:', await page.title());
    // Close browser
    await browser.close();
})();
