
import { test, expect } from '../../fixtures/testFixtures';
import userData from '../../test-data/users.json';
import { AuthAPI } from '../../services/AuthAPI';
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

test.describe('Automation Exercise - Product Quantity in Cart', () => {

    // Runs before each test.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting product quantity test execution');
        await homePage.navigateToHome();
    });

    test('TC_CART_010 - Verify product quantity in cart', async ({
        page,
        request,
        homePage,
        loginPage,
        accountPage,
        productsPage,
        cartPage
    }) => {

        // Step 1: Define test data.
        const quantityToAdd = 4;
        const productName = 'Men Tshirt';
        const expectedPrice = 'Rs. 400';

        const { email, password, name } = userData.validUser;

        // Step 2: Validate test data.
        expectValidEmail(email);

        // Step 3: Verify existing account through API.
        logStep('Verifying user credentials through API');

        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(email, password);

        expect(apiResponse.status()).toBe(200);

        const responseBody = await apiResponse.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe('User exists!');

        // Step 4: Verify homepage.
        logStep('Verifying homepage');

        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 5: Perform browser login.
        logStep('Performing browser login');

        await homePage.openSignupLogin();

        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();

        await loginPage.login(email, password);

        await expect(accountPage.loggedInUser(name)).toBeVisible();

        // Step 6: Clean up existing product from cart.
        logStep('Cleaning up existing cart products');

        await cartPage.openCart();

        const existingRows = cartPage.productRow(productName);

        while (await existingRows.count() > 0) {
            const existingRow = existingRows.first();

            await existingRow.locator('.cart_quantity_delete').click();

            await expect(existingRow).toHaveCount(0);
        }

        // Step 7: Navigate to Products page.
        logStep('Navigating to products page');

        await productsPage.openProductsPage();

        // Step 8: Open product details.
        logStep(`Opening ${productName} product details`);

        await productsPage.openProductDetails(productName);

        // Step 9: Set quantity and add product to cart.
        logStep(`Adding ${quantityToAdd} units of ${productName} to cart`);

        await productsPage.addProductToCartFromDetails(quantityToAdd);

        await expect(productsPage.continueShoppingButton).toBeVisible();

        await productsPage.continueShopping();

        // Step 10: Open shopping cart.
        logStep('Opening shopping cart');

        await cartPage.openCart();

        await expect(cartPage.shoppingCartHeading).toBeVisible();

        // Step 11: Verify product row and unit price.
        logStep('Verifying product details in cart');

        const productRow = cartPage.productRow(productName);

        await expect(productRow).toHaveCount(1);
        await expect(productRow).toContainText(expectedPrice);

        // Step 12: Verify product quantity through UI.
        logStep('Validating product quantity through UI');

        await expect(
            productRow.locator('.cart_quantity button')
        ).toHaveText(String(quantityToAdd));

        // Step 13: Verify quantity using reusable POM method.
        const actualQuantity = await cartPage.getProductQuantity(productName);

        expect(actualQuantity).toBe(quantityToAdd);

        // Step 14: Log successful completion.
        logStep('Product quantity verification completed successfully');

    });

});