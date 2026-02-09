
import { BasePage } from './BasePage';

export class SearchPage extends BasePage {

  async search(product: string) {
    await this.page.getByRole('textbox', { name: 'What are you looking for?' }).fill(product);

    // click search icon OR fallback Enter
    try {
      await this.page.getByRole('button', { name: '' }).click();
    } 
    catch {
      await this.page.keyboard.press('Enter');
    }

    //  Fix 4: wait for results page to load
    await this.page.waitForLoadState('domcontentloaded');

    // Fix 4 (optional): wait for any product link to appear
    // If this selector doesn't work, we can replace it with correct one after inspecting DOM
    await this.page.locator('a').first().waitFor({ state: 'visible', timeout: 20000 });
  }

  //  Fix 2: Partial match product open (more stable)
  async openProductByPartialName(partialText: string) {
    const link = this.page.locator('a', { hasText: partialText }).first();
    await link.waitFor({ state: 'visible', timeout: 20000 });
    await link.click();
  }
}









// Your original method but safer (uses hasText)
  // async openProductByName(name: string) {
  //   const link = this.page.locator('a', { hasText: name }).first();
  //   await link.waitFor({ state: 'visible', timeout: 20000 });
  //   await link.click();
  // }

  // // ✅ Fix 3: Debug method — prints all link texts found (helps find correct name)
  // async debugAllLinks() {
  //   const links = await this.page.getByRole('link').allTextContents();
  //   console.log('Links found on page:', links);
  // }
