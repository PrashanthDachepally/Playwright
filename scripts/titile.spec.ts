import {test,expect,Browser,Page} from '@playwright/test';
import { chromium } from '@playwright/test';    

test('SampleTitle',async()=>{
    const browser: Browser = await chromium.launch({ headless: false });
    const page: Page = await browser.newPage();
    await page.goto('https://playwright.dev/docs/running-tests');
    const title = await page.title();
    await expect(title).toBe('Playwright');
    await browser.close();
});