/* This test file contains end to end tests, these end to end tests should be kept to a minum as they are more expensive/resource intensive to run,
 i added other cheaper to run static tests under src/tests/static that should be used to validate static page behavior. 
 its a good practice not to use end-to-end tests to validate static behavior. You should also apply the same concept for backend tests.
 */
import { test, expectT as expect } from '../../src/fixtures/testrailFixture';
import { LoginPage } from '../../src/pages/LoginPage';
import { InventoryPage } from '../../src/pages/InventoryPage';
import { CartPage } from '../../src/pages/CartPage';
import { CheckoutStepOnePage } from '../../src/pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../../src/pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '../../src/pages/CheckoutCompletePage';
import { validUser, checkoutUserFactory, productsToAdd } from '../../src/fixtures/testData';

test.describe('Checkout happy path', () => {
  
  // global setup, runs before each test
  test.beforeEach(async ({ page }) => {
    console.log("[BEFORE EACH] Starting new clean test environment");
    // Ensures every test starts from the login page 
    await page.goto('/');
  });

  // global teardown, runs after each test
   test.afterEach(async ({ page }) => {
    console.log("[AFTER EACH] Test completed, cleaning up page.");
    await page.close(); // (browser context closes automatically, but this is explicit)
  });

  test('C1234 – user can buy two products and logout', async ({ page }, testInfo) => {
    // attaching TestRail case ID as an annotation so the fixture can read it
    testInfo.annotations.push({
      type: 'testrailCaseId',
      description: 'C1234'
    });
    
    // initialze all page objects needed 
    const loginPage = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const stepOne = new CheckoutStepOnePage(page);
    const stepTwo = new CheckoutStepTwoPage(page);
    const complete = new CheckoutCompletePage(page);

    // test steps
    // 1. login
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await inventory.assertOnPage();
    console.log("Successfully logged in and reached inventory page."); // this is an example of debug ability 


    // 2. add two products
    for (const product of productsToAdd) {
      await inventory.addProductByName(product);
    }
     await inventory.assertCartBadgeCount(productsToAdd.length);

    // 3. verify cart items
    await inventory.openCart();
    await cart.assertItems(productsToAdd);
    console.log("Successfully validated cart contents."); // this is an example of debug ability 

 
    // 4. Checkout and complete purchase
    await cart.checkout();
    const checkoutUser = checkoutUserFactory();
    await stepOne.fillForm(checkoutUser);
    await stepOne.continue();
    await stepTwo.finish();
 

    // 5. confirm success message
    await complete.assertSuccessMessage();
    await complete.backHome();
   await page.waitForSelector('#react-burger-menu-btn', {
   state: 'visible',
   timeout: 15000,
 });

    // 6. Logout & confirm login page
    console.log("Current URL:", page.url());
    await inventory.openMenuAndLogout();
     
    await expect(page).toHaveURL(/.*saucedemo\.com/);
  });
});
