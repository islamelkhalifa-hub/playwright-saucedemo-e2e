/*
this file contains static tests, these tests are cheap to run and we should use as much of them as possible as opposed to end to end tests
*/
import { test, expectT as expect } from '../../src/fixtures/testrailFixture';
import { LoginStaticPage } from '../../src/pages/static/LoginStaticPage';
import { InventoryStaticPage } from '../../src/pages/static/InventoryStaticPage';

test.describe('Static UI checks (non-E2E)', () => {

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

  test(
    'C2001 – Login page static UI loads correctly',
    {
      annotation: {
        type: 'testrailCaseId',
        description: 'C2001'
      }
    },
    async ({ page }) => {
      const loginStatic = new LoginStaticPage(page);

      await loginStatic.goto();
      await loginStatic.assertStaticUI();

      // Extra sanity: inventory must not appear
      await expect(page.locator('.inventory_list')).not.toBeVisible();
    }
  );

  test(
    'C2002 – Inventory static UI elements render',
    {
      annotation: {
        type: 'testrailCaseId',
        description: 'C2002'
      }
    },
    async ({ page }) => {
      const inventoryStatic = new InventoryStaticPage(page);

      await inventoryStatic.gotoDirect();
      await inventoryStatic.assertStaticUI();
    }
  );

});
