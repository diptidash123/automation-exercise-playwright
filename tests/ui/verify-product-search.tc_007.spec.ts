
// Import the custom Playwright test setup and assertions.
// The custom fixture provides reusable page objects such as homePage and productsPage.
import { test, expect } from '../../fixtures/testFixtures';

// Import the shared utility for readable step logs in the test output.
import { logStep } from '../../utils/commonUtils';

// Group product-search scenarios under a descriptive suite name in the Playwright report.
test.describe('Automation Exercise - Product Search', () => {

    // beforeEach runs before every test and uses the HomePage page object to open the application.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting product search test execution');
        await homePage.navigateToHome();
    });

    test('TC_SEARCH_007 - Verify product search @smoke @regression', async ({
        page,
        homePage,
        productsPage
    }) => {

        // The fixture injects page (the browser tab) and reusable page objects into this test.
        // This scenario performs UI actions only; it does not call an API.

        // Step 1: Confirm the homepage loaded successfully.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 2: Use the ProductsPage page object to navigate to the products screen.
        // The page object encapsulates the underlying locator and click action.
        logStep('Navigating to products page');
        await productsPage.clickProducts();

        // Step 3: Call the reusable search method with the product name to search for.
        logStep('Searching for product: Winter Top');
        await productsPage.searchProduct('Winter Top');

        // Step 4: Verify that the search-results section is displayed.
        logStep('Verifying searched products section');
        await expect(productsPage.searchedproductsvisible).toBeVisible();

        // Step 5: Check that the first matching product's View Product control is visible.
        await expect(productsPage.viewproductvisible.first()).toBeVisible();

        // Step 6: Confirm the results locator matches at least one product.
        await expect(productsPage.viewproductvisible).not.toHaveCount(0);

        // Final utility log marks successful completion of the scenario.
        logStep('Product search test completed successfully');

    });

});