
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  private addToCartLink: Locator;
  private checkoutLink: Locator;
  private plusQtyButton: Locator;

  constructor(page: Page) {
    super(page);

    // Prefer text-based locators where possible (more stable than icon glyphs)
    this.addToCartLink = this.page.locator('a:has-text("Add to cart")');
    this.checkoutLink = this.page.locator('a:has-text("Checkout")');
    this.plusQtyButton = this.page.getByRole('button', { name: '' }); // icon based, but matches your recording
  }

  // ✅ Used in TC03 (if you still use direct URL navigation)
  async openProductByUrl(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  // ✅ Used in TC02 (open product from listing by visible text)
  async openProductByText(text: string) {
    await this.page.getByText(text).first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ✅ Used in TC02 (increase quantity)
  async increaseQty(times: number) {
    for (let i = 0; i < times; i++) {
      await this.plusQtyButton.click();
    }
  }

  // ✅ Used across tests
  async addToCart() {
    await this.addToCartLink.first().waitFor({ state: 'visible', timeout: 20000 });
    await this.addToCartLink.first().click();
  }

  // ✅ Used in TC02 + TC03
  async checkoutFromMiniCart() {
    await this.checkoutLink.first().waitFor({ state: 'visible', timeout: 20000 });
    await this.checkoutLink.first().click();
  }

  async openSecondProductFromListing() {
  const secondProductLink = this.page
    .locator('article')
    .nth(1)           // ✅ second product (Ball Chair)
    .getByRole('link')
    .first();

  await secondProductLink.waitFor({ state: 'visible', timeout: 20000 });
  await secondProductLink.click();

  //await this.scrollDown(); //
}

  // ✅ Used in TC05 (if Furniture listing contains "Choose Biscuit" link)
  async openProductHavingChooseBiscuitFromFurnitureListing() {
    const chooseBiscuitLink = this.page.getByRole('link', { name: /Choose Biscuit/i }).nth(1);
    await chooseBiscuitLink.waitFor({ state: 'visible', timeout: 20000 });
    await chooseBiscuitLink.scrollIntoViewIfNeeded();
    await chooseBiscuitLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  // ✅ Used in TC05 (Choose Biscuit on product page)
  async chooseBiscuit() {
    const chooser =
      this.page.getByRole('link', { name: /Choose Biscuit/i })
        .or(this.page.getByRole('button', { name: /Choose Biscuit/i }))
        .or(this.page.getByText(/Choose Biscuit/i));

    await chooser.first().waitFor({ state: 'visible', timeout: 20000 });
    await chooser.first().scrollIntoViewIfNeeded();
    await chooser.first().click();
  }

  // ✅ Used in TC05 (dropdown selection)
  async selectLeatherAniline() {
    const dropdown = this.page.locator('#select2-pvari57-0-21-27-container');
    await dropdown.waitFor({ state: 'visible', timeout: 20000 });
    await dropdown.click();

    await this.page.getByRole('treeitem', { name: /Leather Aniline/i }).locator('span').click();
  }

  
// async scrollDown() {    //
//     await this.page.evaluate(() => {
//       window.scrollBy(0, 1000); // scroll down by 500px
//     });
//   }

  
  // ✅ Used in TC05 (choice boxes)
  async pickChoiceBoxes() {
    await this.page.locator('#choice-boxes-28 span').nth(3).click();
    await this.page
      .locator('li:nth-child(19) > .choice-box-label > .choice-box-content > .choice-box-element')
      .click();
  }
  
}