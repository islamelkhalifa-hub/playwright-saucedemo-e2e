import { Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async expectUrlContains(fragment: string) {
    await expect(this.page).toHaveURL(new RegExp(fragment));
  }

  protected getByDataTest(id: string) {
    return this.page.locator(`[data-test="${id}"]`);
  }
}
