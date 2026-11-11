// 1) Import the custom Playwright test setup and fixtures.
//    - 'test' and 'expect' come from the shared fixture file, which injects reusable page objects such as homePage and loginPage.
import { test, expect } from '../../fixtures/testFixtures';

// 2) Import test-data JSON.
//    - This keeps invalid credentials in a reusable data file instead of hard-coding them inside the test.
import userData from '../../test-data/users.json';

// 3) Import reusable validation and utility helpers.
//    - expectValidEmail is a custom assertion utility used to validate the email format.
//    - logStep is a utility that adds readable step logs in the test output.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

// Group invalid-login scenarios together so the suite is organized and easier to read in the report.
test.describe('Automation Exercise - Invalid Login', () => {

    // beforeEach runs before every test.
    // It uses the reusable HomePage page object to navigate to the app home screen.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting invalid login test execution');
        await homePage.navigateToHome();
    });

    test('TC_LOGIN_003 - Verify login with invalid credentials @regression', async ({
        page,
        homePage,
        loginPage
    }) => {

        // Step 1: Read invalid credentials from the reusable JSON data file.
        const { email, password } = userData.invalidUser;

        // Step 2: Validate the email before trying to log in.
        // This is a utility-level validation and keeps test inputs clean.
        expectValidEmail(email);

        // Step 3: Verify the homepage is loaded.
        // homePage is a reusable page object created by the fixture and holds locator + action methods.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 4: Navigate to the login page through the HomePage action method.
        // openSignupLogin() is a reusable method encapsulating the click on the Signup / Login link.
        logStep('Navigating to login page');
        await homePage.openSignupLogin();

        // Step 5: Verify the login form is visible before entering credentials.
        // loginPage is another reusable component created from the fixture.
        // It contains locators and actions for the login screen.
        logStep('Verifying login form');
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();

        // Step 6: Submit invalid credentials using the reusable loginPage method.
        // This method performs the actual form fill + submit action.
        logStep('Attempting login with invalid credentials');
        await loginPage.login(email, password);

        // Step 7: Confirm the invalid login error is displayed.
        // The error message locator is defined inside the LoginPage page object.
        logStep('Verifying invalid login error message');
        await expect(loginPage.errorMessage).toBeVisible();

        // Step 8: Read the actual error text from the page object method.
        // getErrorMessage() is a reusable page-object method that abstracts locator access.
        const errorText = await loginPage.getErrorMessage();
        console.log('Invalid login error message:', errorText);

        // Step 9: Validate the expected message.
        expect(errorText?.trim()).toBe(
            'Your email or password is incorrect!'
        );

        // Final log to show the invalid-login scenario is complete.
        logStep('Invalid login test completed successfully');
    });
});