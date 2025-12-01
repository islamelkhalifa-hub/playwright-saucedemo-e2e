import { BasePage } from './BasePage';
import { expect } from '@playwright/test';

export class CheckoutCompletePage extends BasePage {
  async assertSuccessMessage() {
    await expect(
      this.page.getByText('Thank you for your order!')
    ).toBeVisible();
  }

  async backHome() {
    await this.getByDataTest('back-to-products').click();
  }
}
