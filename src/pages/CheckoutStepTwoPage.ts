import { BasePage } from './BasePage';

export class CheckoutStepTwoPage extends BasePage {
  async finish() {
    await this.getByDataTest('finish').click();
  }
}
