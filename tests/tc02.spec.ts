import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

test('TC02 Fashion filter price range and checkout', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);

  await home.gotoHome();
  await home.openFashionMenu();

  await page.getByText('up to $250.00').click();
  await page.getByPlaceholder('From').fill('10');
  await page.getByPlaceholder('to').fill('250');
  await page.locator('#btn-custom-price-range').click();

  await product.openProductByText('Glasses brand 2 Sunglasses');
  await product.increaseQty(3);

  await product.addToCart();
  await product.checkoutFromMiniCart();
});