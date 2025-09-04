import {test,Browser,Page, expect} from '@playwright/test';
import { chromium } from '@playwright/test';

test('SampleBasicAuth', async () => {
    const browser: Browser = await chromium.launch({ headless: false });
    const page: Page = await browser.newPage();
    const Username:any="admin";
    const Password:any="admin";
    const Header='Basic '+btoa(Username+':'+Password);
    await page.setExtraHTTPHeaders({ Authorization: Header });
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
    await page.screenshot({ path: './Screenshot/basic_auth.png' });
    await browser.close();
});
