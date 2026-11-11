// For your TC_REG_001 - Verify successful user registration, you can introduce API testing in three useful places:
// 1. Use API to verify whether the registered user exists.
// 2. Use API to retrieve and validate the registered user's details.
// 3. Use API to delete the test account after registration, instead of leaving test data behind.

import { test, expect } from '../../fixtures/testFixtures';
import userData from '../../test-data/users.json';
import { generateUniqueEmail } from '../../utils/testDataGenerator';

// Group registration-related tests so they are easy to find in reports.
test.describe('Automation Exercise - User Registration', () => {

    // HOOK: Runs before each test; open the homepage so every test starts from a known page.
    test.beforeEach(async ({ homePage }) => {
        console.log('Starting registration test execution...');
        await homePage.navigateToHome();
    });

    // Test Execution TC_001 
    test('TC_REG_001 - Verify successful user registration', async ({ page, request , homePage, signupPage, accountPage }) => {

        // Shared static test-account identity used by the related login and registration tests.
        //const username = 'Avery Kimriye';
        //const email = 'avery.kimriye.qa2026233@example.com';
        const username = userData.validUser.name;
        //const email = userData.validUser.email;
        const email = generateUniqueEmail();
        const password = userData.validUser.password;
         let accountCreated = false;

        // Step 1: Verify the homepage loaded by checking its title, URL, and main image.
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(page).toHaveURL(/automationexercise\.com/);
        await expect(homePage.homePageImage).toBeVisible();

        // Step 2: Open the signup/login page from the homepage.
        await homePage.openSignupLogin();

        // Step 3: Confirm the new-user signup form is visible before entering details.
        await expect(signupPage.newUserSignupHeading).toBeVisible();

        // Step 4: Enter the test user's name and email, then submit the initial signup form.
        await signupPage.enterSignupDetails(username, email);
        await signupPage.clickSignup();

        // Step 5: Verify the site advanced to the account-information form.
        await expect(signupPage.accountInformationHeading).toBeVisible();

        // Step 6: Complete account details, including password, title, birth date, and email preferences.
        await signupPage.enterAccountInformation();

        // Step 7: Enter the user's contact and postal-address information.
        await signupPage.enterAddressInformation();

        // Step 8: Submit the completed registration form to create the account.
        await signupPage.clickCreateAccount();

        // Step 9: Verify the site displays its account-created confirmation.
        await expect(accountPage.accountCreatedMessage).toBeVisible();
         accountCreated = true;
        try {

            // Continue to homepage
            await accountPage.continueToHome();

            // Verify UI registration
            await expect(accountPage.loggedInUser(username)).toBeVisible();

            // API VALIDATION: Retrieve registered user details
            const apiResponse = await request.get(
                'https://automationexercise.com/api/getUserDetailByEmail',
                {
                    params: {
                        email: email
                    }
                }
            );

            expect(apiResponse.status()).toBe(200);

            const apiResponseBody = await apiResponse.json();

            // Validate backend registration details
            expect(apiResponseBody.responseCode).toBe(200);
            expect(apiResponseBody.user.email).toBe(email);
            expect(apiResponseBody.user.name).toBe(username);

            console.log('Registered user API response:', apiResponseBody);

        } 
        finally {

            // Account deletion is intentionally disabled for now; uncomment this block when cleanup is needed.
            /*
            if (accountCreated) {
                const deleteResponse = await request.delete(
                    'https://automationexercise.com/api/deleteAccount',
                    {
                        form: {
                            email: email,
                            password: password
                        }
                    }
                );

                expect(deleteResponse.status()).toBe(200);

                const deleteResponseBody = await deleteResponse.json();

                expect(deleteResponseBody.responseCode).toBe(200);
                expect(deleteResponseBody.message).toBe('Account deleted!');

                console.log('Test account deleted successfully.');
            }
            */
        }

    });

});