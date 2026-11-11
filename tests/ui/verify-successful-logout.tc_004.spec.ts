// 1) Import custom Playwright fixture setup.
//    - 'test' and 'expect' come from the shared fixture file, which injects reusable page objects for the page under test.
import { test, expect } from '../../fixtures/testFixtures';

// 2) Import reusable test data.
//    - The valid user credentials are stored in a JSON file so the same data can be reused across tests.
import userData from '../../test-data/users.json';

// 3) Import utility functions.
//    - expectValidEmail validates the input email format before using it in the login flow.
//    - logStep prints readable step names in the console for easier debugging and interview explanation.
import { expectValidEmail } from '../../utils/customAssertions';
import { logStep } from '../../utils/commonUtils';

// Group logout-related tests into one suite for better reporting and organization.
test.describe('Automation Exercise - User Logout', () => {

    // beforeEach runs before every test and uses the HomePage object to go to the app homepage.
    test.beforeEach(async ({ homePage }) => {
        logStep('Starting logout test execution');
        await homePage.navigateToHome();
    });

    test('TC_LOGOUT_004 - Verify successful logout', async ({
        page,
        homePage,
        loginPage,
        accountPage
    }) => {

        // Step 1: Read the valid account data from the reusable JSON file.
        const { email, password, name } = userData.validUser;

        // Step 2: Validate the email format using the utility assertion.
        expectValidEmail(email);

        // Step 3: Verify homepage loads correctly.
        // homePage is a reusable page object created from the fixture and encapsulates navigation and page locators.
        logStep('Verifying homepage');
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 4: Open the Signup / Login page using the reusable HomePage action method.
        // openSignupLogin() hides the raw click logic behind the page object.
        logStep('Navigating to login page');
        await homePage.openSignupLogin();

        // Step 5: Verify the login form is visible before logging in.
        // loginPage is another reusable component that stores the form locators and actions.
        logStep('Verifying login form');
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();

        // Step 6: Perform login with valid credentials using the reusable loginPage method.
        logStep('Performing login with valid credentials');
        await loginPage.login(email, password);

        // Step 7: Validate the logged-in state using the account page object.
        // accountPage.loggedInUser(name) is a reusable locator wrapper that checks the account name is visible.
        await expect(accountPage.loggedInUser(name)).toBeVisible();

        // Step 8: Trigger logout using the reusable account page object action.
        // clicklogout() abstracts the click behavior and keeps the test readable.
        logStep('Performing user logout');
        await accountPage.clicklogout();

        // Step 9: After logout, verify the user is redirected back to the login page.
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginForm).toBeVisible();

        // Step 10: Final log to show the logout flow completed successfully.
        logStep('Logout test completed successfully');
    });
});
