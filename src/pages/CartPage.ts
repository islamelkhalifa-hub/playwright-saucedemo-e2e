import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class CartPage extends BasePage {
  async assertItems(names: string[]) {
    for (const name of names) {
      await expect(
        this.page.locator('.cart_item .inventory_item_name', { hasText: name })
      ).toBeVisible();
    }
  }

  async checkout() {
    await this.getByDataTest('checkout').click();
  }
}
