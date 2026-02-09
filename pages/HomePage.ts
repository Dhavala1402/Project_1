import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  async gotoHome() {
    await this.page.goto('https://smartbearstore.smartbear.com/samples/TestComplete15/smartstore/');
  }

  async clickLogin() {
    await this.page.getByRole('link', { name: ' Log in' }).click();
  }

  async openFashionMenu() {
    await this.page.getByRole('link', { name: 'Fashion ' }).click();
  }

  async openSportsCategory() {
    await this.page.getByRole('link', { name: 'Picture for category Sports' }).click();
  }

  async openFurnitureCategory() {
    await this.page.getByRole('article').filter({ hasText: 'Furniture' }).click();
  }
}