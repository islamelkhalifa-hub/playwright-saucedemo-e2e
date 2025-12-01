import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class InventoryPage extends BasePage {
  async assertOnPage() {
    await this.expectUrlContains('inventory.html');
  }

  async addProductByName(name: string) {
    const item = this.page.locator('.inventory_item').filter({
      has: this.page.locator('.inventory_item_name', { hasText: name })
    }); // stable selectors

    await item.getByRole('button', { name: /add to cart/i }).click(); // conditional wait, not a timeout-based wait.
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  async assertCartBadgeCount(expected: number) {
    const badge = this.page.locator('.shopping_cart_badge');
    await expect(badge).toHaveText(String(expected));
  }

 
  async openMenuAndLogout() {
   const menuButton = this.page.locator('#react-burger-menu-btn');
   await menuButton.click();
   const logoutButton = this.page.locator('#logout_sidebar_link');
   await logoutButton.click();
  }

 
}
