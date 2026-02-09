
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import { SearchPage } from '../pages/SearchPage';

test('TC01 Register and Search shoe', async ({ page }) => {
  const home = new HomePage(page);
  const auth = new AuthPage(page);
  const search = new SearchPage(page);

  // ✅ Unique data (prevents "already registered" error)
  const unique = Date.now();
  const email = `hitha${unique}@gmail.com`;
  const username = `hitha${unique}`;
  const password = 'hitha12345';

  // ✅ Step 1: Go to site
  await home.gotoHome();

  // ✅ Step 2: Go to Register page
  await home.clickLogin();   
  await auth.clickRegisterLink();

  // ✅ Step 3: Register with unique user
  await auth.register('Hitha', 'S', email, username, password);

  
  // ✅ Step 4: Search product
  await search.search('shoe');
});