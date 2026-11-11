// Import the project's custom Playwright test and assertions.
// Its fixtures inject reusable page objects such as homePage, productsPage, and cartPage.
import { test, expect } from '../../fixtures/testFixtures';

// Account data is stored separately so the same credentials can be reused by other tests.
import userData from '../../test-data/users.json';

// AuthAPI wraps the login-verification HTTP request so the test does not implement request details itself.
import { AuthAPI } from '../../services/AuthAPI';

// Group product-quantity scenarios under a descriptive name in the Playwright report.
test.describe('Automation Exercise - Product Quantity in Cart', () => {

    // beforeEach runs before every test and uses the HomePage page object to open the application.
    // This test uses console logging rather than the shared logStep utility.
    test.beforeEach(async ({ homePage }) => {
        console.log('Starting product quantity test execution...');
        await homePage.navigateToHome();
    });

test('TC_CART_010 - verify product quantity in cart', async ({ page, request , homePage, loginPage, accountPage, productsPage, cartPage }) => {

    // The custom fixture provides the browser page, API request context, and reusable page objects.
    // This scenario combines an API pre-check with UI login, product selection, and cart verification.

    // Test inputs: the quantity to add and the product used for the cart assertions.
    const quantityToAdd = 5;
    const productName = 'Men Tshirt';

    // Read the existing account's credentials and display name from shared JSON test data.
        const { email, password, name } = userData.validUser;

        // API pre-check: pass Playwright's request fixture into AuthAPI, then call its reusable verifyLogin method.
        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(email, password);

        // Check the HTTP status and API payload to confirm the account exists before continuing in the browser.
        expect(apiResponse.status()).toBe(200);
        const apiResponseBody = await apiResponse.json();
        expect(apiResponseBody.responseCode).toBe(200);
        expect(apiResponseBody.message).toBe('User exists!');

    // Verify the homepage is ready; beforeEach already navigated there.
    await expect(homePage.homePageImage).toBeVisible();

    // Use HomePage's reusable navigation action to open the login screen.
    await homePage.openSignupLogin();

    // Confirm the login screen is ready, then use LoginPage's reusable method to fill and submit credentials.
    await expect(loginPage.loginHeading).toBeVisible();
    await loginPage.login(email, password);

    // AccountPage provides a reusable locator for verifying the authenticated user's name.
    await expect(accountPage.loggedInUser(name)).toBeVisible();

    // The demo account's cart persists between test runs, so record the current quantity first.
    await cartPage.openCart();
    await expect(cartPage.shoppingCartHeading).toBeVisible();
    const existingProductRows = cartPage.productRow(productName);
    const initialQuantity = await existingProductRows.count() > 0
        ? await cartPage.getProductQuantity(productName)
        : 0;

    // Use ProductsPage to navigate to the products listing.
    await productsPage.openProductsPage();

    // Open the selected product's details through the page-object method.
    await productsPage.openProductDetails(productName);

    // Set the requested quantity and add the item; the page object encapsulates the underlying UI interactions.
    await productsPage.addProductToCartFromDetails(quantityToAdd);

    // Wait for the confirmation control, then dismiss it using the reusable ProductsPage action.
    await expect(productsPage.continueShoppingButton).toBeVisible();
    await productsPage.continueShopping();

    // Navigate to the cart using the CartPage object.
    await cartPage.openCart();

    // Confirm the cart is displayed before checking its contents.
    await expect(cartPage.shoppingCartHeading).toBeVisible();

    // productRow() is a reusable CartPage locator helper; verify the item and its unit price.
    const menTshirtRow = cartPage.productRow(productName);

    await expect(menTshirtRow).toBeVisible();
    await expect(menTshirtRow).toContainText('Rs. 400');

    // The cart merges additional units with any existing line, so expect the previous quantity plus this addition.
    const expectedQuantity = initialQuantity + quantityToAdd;
    await expect(menTshirtRow.locator('.cart_quantity button'))
        .toHaveText(String(expectedQuantity));

    const actualQuantity = await cartPage.getProductQuantity(productName);

    // Independently verify the quantity parsed by CartPage against the expected accumulated quantity.
    expect(actualQuantity).toBe(expectedQuantity);
});

});