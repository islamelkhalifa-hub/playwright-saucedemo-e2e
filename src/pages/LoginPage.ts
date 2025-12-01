import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.getByDataTest('username').fill(username); // example of stable selectors + conditional wait, not a timeout-based wait.
    await this.getByDataTest('password').fill(password);
    await this.getByDataTest('login-button').click();
  }
}
