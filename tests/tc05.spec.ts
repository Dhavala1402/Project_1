import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('TC05 Furniture variant add/remove and checkout', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await home.gotoHome();
  await home.openFurnitureCategory();

  await product.openSecondProductFromListing();

//   console.log("URL:", page.url());
// console.log("Choose Biscuit count:", await page.locator('text=Choose Biscuit').count());
  //await product.chooseBiscuit();
  await product.selectLeatherAniline();
  await product.pickChoiceBoxes();

  await product.addToCart();
  
  //await cart.checkoutLink();
  
});

