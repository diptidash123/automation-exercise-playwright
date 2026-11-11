// 1) Import the custom Playwright test setup and fixtures.
//    - 'test' and 'expect' come from the shared fixture file, which injects reusable page objects like homePage and signupPage.
import { test, expect } from '../../fixtures/testFixtures';

// 2) Import test data from JSON.
//    - The same valid user data is used for both API verification and UI duplicate-registration scenario.
import userData from '../../test-data/users.json';

// 3) Import reusable API service.
//    - AuthAPI is a reusable API wrapper that calls the login endpoint without duplicating request logic inside the test.
import { AuthAPI } from '../../services/AuthAPI';

// 4) Import utility helpers.
//    - expectValidEmail checks the email format before using it in the test.
//    - logStep adds readable step logs for debugging and interview explanations.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

test.describe('Automation Exercise - Existing Email Registration', () => {

    // beforeEach runs before every test and uses the HomePage page object to navigate to the home screen.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting existing email registration test execution');
        await homePage.navigateToHome();
    });

    test('TC_REG_005 - Verify registration with existing email', async ({
        page,
        request,
        homePage,
        signupPage
    }) => {

        // Step 1: Read an existing account's email and name from the JSON test data.
        const { email, name } = userData.validUser;

        // Step 2: Validate the email format using a reusable utility.
        expectValidEmail(email);

        // Step 3: Verify through API that the account already exists.
        // This uses the reusable API layer instead of writing raw HTTP code in the test.
        logStep('Verifying existing user through API');

        const authAPI = new AuthAPI(request);
        const apiResponse = await authAPI.verifyLogin(
            email,
            userData.validUser.password
        );

        expect(apiResponse.status()).toBe(200);

        const responseBody = await apiResponse.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe('User exists!');

        // Step 4: Verify homepage loads correctly.
        // homePage is a reusable page object with actions like navigateToHome() and openSignupLogin().
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 5: Navigate to the Signup / Login page using the page object method.
        logStep('Navigating to signup page');
        await homePage.openSignupLogin();

        // Step 6: Confirm the signup form is visible before attempting duplicate registration.
        // signupPage is a reusable page object for signup-related selectors and actions.
        logStep('Verifying new user signup form');
        await expect(signupPage.newUserSignupHeading).toBeVisible();
        await expect(signupPage.signupForm).toBeVisible();

        // Step 7: Attempt registration with an already-used email.
        // enterSignupDetails() and clickSignup() are reusable methods from the signup page object.
        logStep('Attempting registration with existing email');
        await signupPage.enterSignupDetails(name, email);
        await signupPage.clickSignup();

        // Step 8: Validate that the application blocks duplicate email registration.
        // existingEmailError and getExistingEmailError() are reusable page-object methods for the error state.
        logStep('Verifying existing email error message');
        await expect(signupPage.existingEmailError).toBeVisible();

        const errorText = await signupPage.getExistingEmailError();
        console.log('Existing email error message:', errorText);

        expect(errorText?.trim()).toBe(
            'Email Address already exist!'
        );

        // Step 9: Final step log indicates the duplicate-registration check is complete.
        logStep('Existing email registration test completed successfully');
    });
});