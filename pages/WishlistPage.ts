
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class WishlistPage extends BasePage {
  private throbber: Locator;

  constructor(page: Page) {
    super(page);
    this.throbber = this.page.locator('.throbber-flex, .throbber');
  }


  // ✅ Adds the first visible product to wishlist from Sports listing page
  async addFirstProductToWishlist() {
    const productCard = this.page
      .locator('article')
      .filter({ has: this.page.getByRole('heading', { level: 3 }) })
      .filter({ has: this.page.getByRole('link', { name: '' }) })
      .first();

    await productCard.waitFor({ state: 'visible', timeout: 30000 });
    await productCard.scrollIntoViewIfNeeded();
    await productCard.hover();
    await productCard.getByRole('link', { name: '' }).first().click();
  }

  // ✅ close popup only if it exists (prevents timeout when popup is not shown)
  async closePopupIfVisible() {
    const closeBtn = this.page.getByRole('button', { name: /close/i });
    if (await closeBtn.isVisible().catch(() => false)) {
      await closeBtn.click();
    }

    const blocker = this.page.locator('.canvas-blocker');
    if (await blocker.isVisible().catch(() => false)) {
      await blocker.click();
    }
  }

  async viewWishlist() {
    await this.page.getByRole('link', { name: /View Wishlist/i }).click();
  }

  async increaseFirstItemQty() {
    await this.page.getByRole('button', { name: '' }).first().click();
  }

  // ✅ Move ONE wishlist item to cart (waits for overlay)
  async addFirstWishlistItemToCart() {
    const btn = this.page.locator('a[title="Add to cart"][data-type="cart"]').first();
    await btn.waitFor({ state: 'visible', timeout: 20000 });
    await btn.click();
    await this.waitForThrobberToDisappear();
  }

  // ✅ Move ALL wishlist items to cart (robust against DOM changes)
  async addAllWishlistItemsToCart() {
    // if wishlist empty, don't fail
    if (await this.page.getByText(/wishlist is empty/i).isVisible().catch(() => false)) return;

    const addButtons = this.page.locator('a[title="Add to cart"][data-type="cart"]');

    while (await addButtons.count() > 0) {
      await addButtons.first().scrollIntoViewIfNeeded();
      await addButtons.first().click();
      await this.waitForThrobberToDisappear();
      await this.page.waitForTimeout(250);
    }
  }

  private async waitForThrobberToDisappear() {
    await this.throbber.first().waitFor({ state: 'hidden', timeout: 30000 }).catch(() => {});
  }

  // ✅ Compatibility aliases (so old tests won't break)
  async addToWishlist() {
    await this.addFirstProductToWishlist();
  }
  async closePopup() {
    await this.closePopupIfVisible();
  }
}