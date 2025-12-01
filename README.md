# Playwright E2E – SauceDemo Checkout Flow

This project implements a Playwright-based E2E test suite for https://www.saucedemo.com/.

## How to Install & Run

from projet home directory run 

npm install
npx playwright install

# Run all tests
 
from projet home directory run 

npx playwright test
```

## Structure

- `src/pages` – Page Object Model classes
- `src/fixtures` – test data + TestRail fixture
- `src/testrail` – mock TestRail client
- `tests/e2e` – end-to-end tests
-  `tests/static` - static tests

## Mock TestRail

- `TestRailClient` logs results to the console.
- `testrailFixture` reads `testrailCaseId` annotation from each test and reports pass/fail.


                    ### Design & Architectural Decisions
                    
1. Page Object Model (POM) for Maintainability

The suite uses a clear Page Object Model (POM) separation:

src/pages/
  LoginPage.ts
  InventoryPage.ts
  CartPage.ts
  CheckoutStepOnePage.ts
  CheckoutStepTwoPage.ts
  CheckoutCompletePage.ts
  static/
    LoginStaticPage.ts
    InventoryStaticPage.ts

Why? 
Centralizes locators and UI behaviors
Reduces duplication across tests
Easy to update when the UI changes
Makes tests easier to read and maintain
Each POM exposes business-level actions (e.g. login(), addProductByName()), keeping test files simple.

2. Use of Stable Selectors (data-test, roles, IDs)

Selectors were intentionally chosen for stability and robustness:
- getByRole() for semantic UI elements
- Static IDs like #react-burger-menu-btn

This reduces flakiness caused by layout changes or styling updates.

3. TestRail Integration via a Custom Playwright Fixture

A custom fixture (testrailFixture.ts) extends Playwright’s test runner:
- Reads TestRail Case IDs via annotations
- Automatically reports status after each test
- Uses a mock TestRailClient for demonstration
Keeps reporting logic separate from test logic

4. Clear Separation of Static Tests vs. E2E Tests

E2E tests are intentionally limited because they are:
- Slower
- More resource-intensive
- More brittle
Static UI tests live under tests/static/
These validate non-interactive page elements without requiring login or full workflows.
Below is a guiding principle
- Static/UI smoke → Fast , use as much of them as you can
- API/contract tests → Mid-tier
- End-to-end flows → This should be kept to minimum, they are more expensive to run and more error prone

6. Setup & Teardown for Clean Test Runs

Playwright already provides full isolation, but explicit hooks were added:
beforeEach → Ensures all tests start at the login page
afterEach → Closes the page and logs completion
globalSetup / globalTeardown → Suite-level initialization and cleanup

This ensures that each test starts from a known clean state. and demonstrates best practices for re-runnable suites.

7. Debug Logging in Key Steps

Strategic debug logs examples were added to make the E2E flow easier to trace:
[DEBUG] Successfully logged in...
[DEBUG] Successfully validated cart...
[DEBUG] Successfully completed purchase...

8. Assumptions

- Environment is stable. The suite assumes https://www.saucedemo.com is accessible, with no rate limiting or network restrictions.
- Test accounts are static and reusable. The user standard_user / secret_sauce is assumed to always exist and behave consistently across runs.
- UI elements remain stable. The test suite assumes SauceDemo’s DOM structure, data-test attributes, and element IDs remain unchanged.
- Checkout does not require real payment processing.
 

9. Next-Step Improvements
- Add API-Level Tests for Faster Feedback, SauceDemo does not expose a real backend API, but in a real system: Cart operations, Inventory, Login, Checkout would all be validated at the API layer to reduce the need for UI-only tests.
- Introduce CICD Pipeline Integration (GitHub Actions, Slack notifications)
- Add Retry Logic for Known Flaky Areas when integrated with CICD
- Real TestRail Integration
- Expand Static Test Coverage, additional static validation could be applied to: Product card consistency, Footer/header links, Locked-out user error messages, Sorting and filtering UI
- Implement Page Assertions in POM Itself, Each page object could include an assertLoaded() method that ensures critical elements are present and reduce repeated assertions inside test files