import { BasePage } from './BasePage';
import { CheckoutUser } from '../fixtures/testData';

export class CheckoutStepOnePage extends BasePage {
  async fillForm(user: CheckoutUser) {
    await this.getByDataTest('firstName').fill(user.firstName);
    await this.getByDataTest('lastName').fill(user.lastName);
    await this.getByDataTest('postalCode').fill(user.postalCode);
  }

  async continue() {
    await this.getByDataTest('continue').click();
  }
}
