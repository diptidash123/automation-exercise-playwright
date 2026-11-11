
// Import the project's custom Playwright test setup and assertions.
// Its fixtures inject reusable page objects such as homePage, cartPage, and checkoutPage.
import { test, expect } from '../../fixtures/testFixtures';

// Keep account and demo payment inputs in shared JSON test data.
import userData from '../../test-data/users.json';
import paymentData from '../../test-data/payment.json';

// AuthAPI wraps the HTTP request used to verify credentials, keeping request logic out of the test.
import { AuthAPI } from '../../services/AuthAPI';

// Shared utilities: validate email input and write readable step messages to the test output.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

// Group checkout and payment scenarios under a descriptive Playwright report suite.
test.describe('Automation Exercise - Order Placement and Payment', () => {

    // beforeEach runs before every scenario and uses HomePage's reusable navigation method.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting order placement and payment test execution');
        await homePage.navigateToHome();
    });

    test('TC_CHECKOUT_011 - Verify order placement and payment', async ({
        page,
        request,
        homePage,
        loginPage,
        accountPage,
        productsPage,
        cartPage,
        checkoutPage
    }) => {

        // The custom fixture provides the browser page, API request context, and page objects used below.
        // This scenario combines an API pre-check with a browser-based login, cart, checkout, and payment flow.

        // Step 1: Read existing account credentials and the expected account name from shared test data.
        const { email, password, name } = userData.validUser;

        // Step 2: Validate the email using a shared custom assertion utility.
        expectValidEmail(email);

        // Step 3: Verify the account through the reusable API service before starting the UI flow.
        // The Playwright request fixture is passed to AuthAPI; verifyLogin() sends the credentials to the endpoint.
        logStep('Verifying user credentials through API');

        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(email, password);

        // Check the HTTP status, then parse and validate the response payload.
        expect(apiResponse.status()).toBe(200);
        const responseBody = await apiResponse.json();
        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe('User exists!');

        // Step 4: Build payment input from the payment JSON file and the account name.
        // Keeping these inputs outside the test makes test data easier to manage and reuse.
        const paymentDetails = {
            name,
            cardNumber: paymentData.validPayment.cardNumber,
            cvc: paymentData.validPayment.cvc,
            expiryMonth: paymentData.validPayment.expiryMonth,
            expiryYear: paymentData.validPayment.expiryYear
        };

        // Step 5: Confirm the browser is on the expected homepage before interacting with it.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 6: Use HomePage and LoginPage methods to perform browser login.
        // These page objects encapsulate the UI locators and actions used by the test.
        logStep('Performing browser login');
        await homePage.openSignupLogin();
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();
        await loginPage.login(email, password);

        // AccountPage provides a reusable locator for verifying the authenticated user's name.
        await expect(accountPage.loggedInUser(name)).toBeVisible();

        // Step 7: Navigate to the product listing using the ProductsPage object.
        logStep('Navigating to products page');
        await productsPage.openProductsPage();

        // Step 8: Open the first product's details through the page object's reusable action.
        logStep('Opening first product details');
        await productsPage.clickFirstProduct();

        // Step 9: Verify the product detail fields exposed by ProductsPage are visible.
        logStep('Verifying selected product details');
        await expect(productsPage.firstProductName).toBeVisible();
        await expect(productsPage.category).toBeVisible();
        await expect(productsPage.price).toBeVisible();
        await expect(productsPage.availability).toBeVisible();
        await expect(productsPage.condition).toBeVisible();
        await expect(productsPage.brand).toBeVisible();

        // Step 10: Add the currently opened product and dismiss the add-to-cart prompt using ProductsPage actions.
        logStep('Adding selected product to cart');
        await productsPage.addCurrentProductToCart();
        await productsPage.continueShopping();

        // Step 11: Open the cart through CartPage and confirm the cart view is ready.
        logStep('Opening shopping cart');
        await cartPage.openCart();
        await expect(cartPage.shoppingCartHeading).toBeVisible();

        // The account cart can contain products from earlier runs; verify the product added by this test
        // instead of assuming the entire persistent cart contains only one row.
        logStep('Verifying cart details');
        const selectedProductRow = cartPage.productRow('Blue Top');
        await expect(selectedProductRow).toHaveCount(1);
        await expect(selectedProductRow).toContainText('Rs. 500');

        // Step 12: Use CheckoutPage's action to proceed and verify the checkout screen opened.
        logStep('Proceeding to checkout');
        await checkoutPage.proceedToCheckout();
        await expect(checkoutPage.checkoutHeading).toBeVisible();

        // Step 13: Recheck the checkout heading before placing the order.
        logStep('Verifying checkout information');
        await expect(checkoutPage.checkoutHeading).toBeVisible();

        // Step 14: Use the reusable CheckoutPage action to place the order and wait for payment form.
        logStep('Proceeding with order placement');
        await checkoutPage.placeOrder();
        await expect(checkoutPage.paymentHeading).toBeVisible();

        // Step 15: Fill the payment form using payment values assembled from the test data.
        logStep('Entering demo payment details');
        await checkoutPage.enterPaymentDetails(
            paymentDetails.name,
            paymentDetails.cardNumber,
            paymentDetails.cvc,
            paymentDetails.expiryMonth,
            paymentDetails.expiryYear
        );

        // Step 16: Submit payment through CheckoutPage's reusable confirmation action.
        logStep('Confirming payment');
        await checkoutPage.confirmPayment();

        // Step 17: Assert the application shows its order-success message.
        logStep('Verifying successful order placement');
        await expect(checkoutPage.orderPlacedMessage).toBeVisible();

        // Step 18: Complete the post-order workflow, then log successful completion.
        await checkoutPage.continueAfterOrder();
        logStep('Order placement and payment test completed successfully');

    });

});