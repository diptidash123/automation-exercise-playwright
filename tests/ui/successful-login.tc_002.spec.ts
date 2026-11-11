// 1) Import the custom Playwright test setup and fixtures.
//    - 'test' and 'expect' come from the custom fixture file, which creates reusable page objects such as homePage, loginPage, and accountPage.
import { test, expect } from '../../fixtures/testFixtures';

// 2) Import test data from JSON.
//    - This keeps credentials outside the test and makes the test data reusable across scenarios.
import userData from '../../test-data/users.json';

// 3) Import the API service layer.
//    - AuthAPI is a reusable api wrapper that handles HTTP login verification instead of duplicating request code in the test.
import { AuthAPI } from '../../services/AuthAPI';

// 4) Import JSON schema validation library.
//    - Ajv validates the API response structure to ensure contract correctness.
import Ajv from 'ajv';
import loginResponseSchema from '../../test-data/schemas/login-response.schema.json';

// 5) Import reusable custom assertions and common utility functions.
//    - These are utility methods used to keep the test readable and consistent across the suite.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

const ajv = new Ajv();

// This test suite groups all login-related scenarios together and gives a clear report name in Playwright.
test.describe('Automation Exercise - User Login', () => {

    // beforeEach runs before every test case,
    // and it navigates to the application home page through the reusable HomePage object.
    test.beforeEach(async ({ homePage }) => {
        console.log('Starting login test execution...');
        await homePage.navigateToHome();
    });

    test('TC_LOGIN_002 - Verify successful login @smoke @regression', async ({ page, request, homePage, loginPage, accountPage }) => {

        // Test data is read from a JSON file.
        // This is the same user account used to verify successful login.
        const { email, password, name } = userData.validUser;

        // Custom assertion utility: validates that the email format is valid before using it in the API/UI flow.
        expectValidEmail(email);

        // API step:
        // - logStep is a reusable utility function used to print human-readable test steps.
        // - AuthAPI(request) creates the API service with Playwright's request context.
        // - verifyLogin(email, password) is a reusable API method that calls the login endpoint.
        logStep('Verifying login through API');
        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(email, password);

        // Assertions on the API response status and payload.
        expect(apiResponse.status()).toBe(200);

        const apiResponseBody = await apiResponse.json();
        expect(apiResponseBody.responseCode).toBe(200);
        expect(apiResponseBody.message).toBe('User exists!');

        // Response header validation to confirm the API is returning the expected content type.
        const headers = apiResponse.headers();
        expect(headers['content-type']).toContain('text/html; charset=utf-8');

        // Response data type validation ensures the API contract is correct.
        expect(typeof apiResponseBody.responseCode).toBe('number');
        expect(typeof apiResponseBody.message).toBe('string');

        // JSON schema validation using Ajv and a reusable schema file.
        // This checks that the API response follows the expected structure.
        const validate = ajv.compile(loginResponseSchema);
        const isValid = validate(apiResponseBody);
        expect(isValid, `Schema validation failed: ${ajv.errorsText(validate.errors)}`).toBe(true);

        console.log('Login API schema validation successful');

        // UI validation starts here.
        // The browser page object and reusable page components are injected through the custom fixture.
        await expect(page).toHaveTitle(/Automation Exercise/i);

        // Utility function for readable test logs.
        logStep('Performing browser login');

        // homePage is a reusable page object created in the fixture.
        // It encapsulates locator definitions and actions like navigation and clicking the Signup/Login link.
        await expect(homePage.homePageImage).toBeVisible();
        await homePage.openSignupLogin();

        // loginPage is a reusable page object representing the login form.
        // It encapsulates selectors and actions like entering credentials and submitting the form.
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();
        await loginPage.login(email, password);

        // accountPage is another reusable page object used to validate the post-login state.
        // It checks whether the logged-in user's name appears on the account page.
        await expect(accountPage.loggedInUser(name)).toBeVisible();
        logStep('Login test completed successfully');
    });
});