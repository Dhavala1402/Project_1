import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
  async clickRegisterLink() {
    await this.page.getByRole('link', { name: 'Register' }).click();
  }

  async register(first: string, last: string, email: string, username: string, password: string) {
    await this.page.getByRole('textbox', { name: 'First name' }).fill(first);
    await this.page.getByRole('textbox', { name: 'Last name' }).fill(last);
    await this.page.getByRole('textbox', { name: 'Email *' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Username *' }).fill(username);
    await this.page.getByRole('textbox', { name: 'Password *', exact: true }).fill(password);
    await this.page.getByRole('textbox', { name: 'Confirm password *' }).fill(password);
    await this.page.getByRole('button', { name: 'Register' }).click();
  }

  async login(usernameOrEmail: string, password: string) {
    await this.page.getByRole('textbox', { name: 'Username or email' }).fill(usernameOrEmail);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.page.getByRole('button', { name: 'Log in' }).click();
  }
}