import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  async openCart() {
    await this.page.getByRole('link', { name: ' Shopping Cart' }).click();
  }

  async checkoutButton() {
    await this.page.getByRole('button', { name: 'Checkout ' }).click();
  }

  async checkoutLink() {
    await this.page.getByRole('link', { name: ' Checkout' }).click();
  }

  // async removeItemByIndex(index: number) {
  //   await this.page.getByRole('link', { name: '' }).nth(index).click();
  // }
}