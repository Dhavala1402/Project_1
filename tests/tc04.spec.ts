import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { WishlistPage } from '../pages/WishlistPage';
import { CartPage } from '../pages/CartPage';

//import { ProductPage } from '../pages/ProductPage';  //

test('TC04 Wishlist add items and checkout', async ({ page }) => {
  const home = new HomePage(page);
  const wishlist = new WishlistPage(page);
  const cart = new CartPage(page);
  //const scrol = new ProductPage(page);  //

  await home.gotoHome();
  await home.openSportsCategory();

  //await scrol.scrollDown();  //
  
  await wishlist.addToWishlist();
  await wishlist.closePopup();

  await wishlist.addToWishlist();
  await wishlist.viewWishlist();

  await wishlist.increaseFirstItemQty();
  await wishlist.addFirstWishlistItemToCart();
  await wishlist.addAllWishlistItemsToCart();

  await cart.openCart();
  await cart.checkoutButton();
});
