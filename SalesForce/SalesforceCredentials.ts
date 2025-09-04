import { Page } from "@playwright/test";

export class SalesforceCredentials {
  private username: string='prashanthdachepally2002@wise-goat-nyzzfz.com';
  private password: string='Prashanth@2002';

  
  async login(page: Page) {
    await page.getByRole("textbox", { name: "Username" }).fill(this.username);
    await page.getByRole("textbox", { name: "Password" }).fill(this.password);
    await page.getByRole("button", { name: "Log In" }).click();
  }
}