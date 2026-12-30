
// Import the shared Playwright test setup, including custom fixtures and assertions.
// The fixtures create reusable page objects that are injected into each test.
import { test, expect } from '../../fixtures/testFixtures';

// Keep test credentials in external JSON data so scenarios can reuse them.
import userData from '../../test-data/users.json';

// Import the API service wrapper so HTTP request logic stays outside the test.
import { AuthAPI } from '../../services/AuthAPI';

// Import shared utilities: validate email input and write readable test-step logs.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

// Group cart-related scenarios under a descriptive suite name in the Playwright report.
test.describe('Automation Exercise - Multiple Products in Cart', () => {

    // beforeEach runs before every scenario and uses the HomePage page object to open the application.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting multiple products in cart test execution');
        await homePage.navigateToHome();
    });

    test('TC_CART_008 - Verify multiple products in cart', async ({
        page,
        request,
        homePage,
        loginPage,
        accountPage,
        productsMultiple,
        cartPage
    }) => {

        // The custom fixture injects Playwright's browser page/request contexts and the page objects
        // needed in this scenario: homePage, loginPage, accountPage, productsMultiple, and cartPage.

        // Step 1: Read the existing user's credentials and display name from the shared test data.
        const { email, password, name } = userData.validUser;

        // Step 2: Use the custom assertion utility to validate the email before sending it to the API or UI.
        expectValidEmail(email);

        // Step 3: Check the account through the API service before starting browser login.
        // AuthAPI receives Playwright's request fixture; verifyLogin() sends the credentials to the login endpoint.
        logStep('Verifying user credentials through API');

        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(email, password);

        // Assert the HTTP status, then parse and validate the endpoint's response data.
        expect(apiResponse.status()).toBe(200);

        const responseBody = await apiResponse.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe('User exists!');

        // Step 4: Verify the browser is on the expected homepage before continuing with UI actions.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 5: Log in through the browser using reusable HomePage and LoginPage actions.
        // The page objects encapsulate the selectors and interactions so the test focuses on behavior.
        logStep('Performing browser login');
        await homePage.openSignupLogin();
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();
        await loginPage.login(email, password);

        // Confirm the authenticated state using the AccountPage's reusable user-name locator.
        await expect(accountPage.loggedInUser(name)).toBeVisible();

        // The demo account's cart persists between runs. Record the starting quantities so this test
        // can verify the exact increase without relying on asynchronous cart deletion.
        logStep('Recording existing cart quantities');
        await cartPage.openCart();

        const testProducts = ['Blue Top', 'Men Tshirt'];
        const initialQuantities: Record<string, number> = {};
        for (const productName of testProducts) {
            const productRows = cartPage.productRow(productName);
            const rowCount = await productRows.count();
            expect(rowCount).toBeLessThanOrEqual(1);
            initialQuantities[productName] = rowCount === 1
                ? await cartPage.getProductQuantity(productName)
                : 0;
        }

        // Step 7: Use the ProductsMultiple page object to navigate to the products listing.
        logStep('Navigating to products page');
        await productsMultiple.openProductsPage();

        // Step 8: Add the first named product using the reusable page-object method.
        logStep('Adding Blue Top to cart');
        await productsMultiple.addProductToCart('Blue Top');
        await productsMultiple.continueShopping();

        // Step 9: Add the second product through the same reusable method, then continue shopping.
        logStep('Adding Men Tshirt to cart');
        await productsMultiple.addProductToCart('Men Tshirt');
        await productsMultiple.continueShopping();

        // Step 10: Open the cart through CartPage and confirm the cart view is ready for assertions.
        logStep('Opening shopping cart');
        await cartPage.openCart();
        await expect(cartPage.shoppingCartHeading).toBeVisible();

        // Step 11: Verify Blue Top is represented by one cart row with the expected price and an increment of one.
        logStep('Verifying Blue Top cart details');
        const blueTopRow = cartPage.productRow('Blue Top');
        await expect(blueTopRow).toHaveCount(1);
        await expect(blueTopRow).toContainText('Rs. 500');
        await expect(
            blueTopRow.locator('.cart_quantity button')
        ).toHaveText(String(initialQuantities['Blue Top'] + 1));

        // Step 12: Verify Men Tshirt's price and that its quantity also increased by exactly one.
        logStep('Verifying Men Tshirt cart details');
        const menTshirtRow = cartPage.productRow('Men Tshirt');
        await expect(menTshirtRow).toHaveCount(1);
        await expect(menTshirtRow).toContainText('Rs. 400');
        await expect(
            menTshirtRow.locator('.cart_quantity button')
        ).toHaveText(String(initialQuantities['Men Tshirt'] + 1));

        // Final utility log indicates all cart assertions passed.
        logStep('Multiple products cart verification completed successfully');

    });

});