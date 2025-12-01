import { Page, expect } from "@playwright/test";

export class LoginStaticPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async assertStaticUI() {
    await expect(this.page).toHaveTitle(/Swag Labs/);

    await expect(this.page.locator('.login_logo')).toBeVisible();
    await expect(this.page.locator('[data-test="username"]')).toBeVisible();
    await expect(this.page.locator('[data-test="password"]')).toBeVisible();
    await expect(this.page.locator('[data-test="login-button"]')).toBeVisible();

    // Footer / static demo credentials
    await expect(this.page.locator('.login_credentials')).toBeVisible();
    await expect(this.page.locator('.login_password')).toBeVisible();
  }
}
