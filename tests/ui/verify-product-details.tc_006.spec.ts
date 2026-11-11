
// Import the custom Playwright test and assertions.
// The custom fixture provides reusable page objects such as homePage and productsPage.
import { test, expect } from '../../fixtures/testFixtures';

// Import the shared step-logging utility used to make test progress clear in the output.
import { logStep } from '../../utils/commonUtils';

// Group product-detail scenarios under a descriptive suite name in the Playwright report.
test.describe('Automation Exercise - Verify Product Details', () => {

    // beforeEach runs before every test and uses the HomePage page object to open the application.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting product details test execution');
        await homePage.navigateToHome();
    });

    test('TC_006 - Verify product details', async ({
        page,
        homePage,
        productsPage
    }) => {

        // The fixture injects page (Playwright browser tab) and reusable page objects.
        // This scenario uses UI automation only; it does not make an API call.

        // Step 1: Confirm the homepage loaded successfully.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 2: Use the ProductsPage action instead of putting navigation locator details in the test.
        logStep('Navigating to products page');
        await productsPage.clickProducts();

        // Step 3: Use the reusable ProductsPage method to open the first product.
        logStep('Opening first product details');
        await productsPage.clickFirstProduct();

        // Step 4: Check the first product's details section is visible.
        logStep('Verifying product details');
        await expect(productsPage.firstproductvisible).toBeVisible();

        // Step 5: Verify key product attributes through locators defined in ProductsPage.
        await expect(productsPage.categoryvisible).toBeVisible();
        await expect(productsPage.pricevisible).toBeVisible();
        await expect(productsPage.availabilityvisible).toBeVisible();
        await expect(productsPage.conditionvisible).toBeVisible();
        await expect(productsPage.brandvisible).toBeVisible();

        // Final utility log marks successful completion of the scenario.
        logStep('Product details verification completed successfully');

    });

});