import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import { SearchPage } from '../pages/SearchPage';
import { ProductPage } from '../pages/ProductPage';

test('TC03 Login and buy watch checkout', async ({ page }) => {
  const home = new HomePage(page);
  const auth = new AuthPage(page);
  const search = new SearchPage(page);
  const product = new ProductPage(page);

  await home.gotoHome();
  await home.clickLogin();
  await auth.login('hitha@gmail.com', 'hitha12345');

  await search.search('watch');
  //await search.openProductByName('CHRONOGRAPH watch The');
    await search.openProductByPartialName('CHRONOGRAPH');

  await product.openProductByUrl('https://smartbearstore.smartbear.com/samples/TestComplete15/smartstore/transocean-chronograph');
  await product.addToCart();
  await product.checkoutFromMiniCart();



});
