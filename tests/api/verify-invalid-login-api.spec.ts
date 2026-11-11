// Verify that the login API rejects invalid user credentials using an API-only test.
import { test, expect } from '@playwright/test';
// Store invalid credentials in shared JSON test data rather than hard-coding them in the request.
import userData from '../../test-data/users.json'

test.describe('Automation Exercise - Invalid Login API', () => {

    test('Verify login returns not found for invalid credentials', async ({ request }) => {

        // Read the invalid email and password from the invalidUser data record.
        const email = userData.invalidUser.email;
        const password = userData.invalidUser.password;

        // Submit the credentials as form fields using Playwright's request fixture.
        const response = await request.post("https://automationexercise.com/api/verifyLogin",
            {
                form:
                {
                    email, password
                }
            });

        // Validate HTTP response status.
        expect(response.status()).toBe(200);

        // Read the JSON response.
        const responseBody = await response.json();

        // Validate the API-level error code and message for an unknown account.
        expect(responseBody.responseCode).toBe(404);
        expect(responseBody.message).toBe('User not found!');

        // Log the body for diagnostic output.
        console.log('Invalid Login API Response:', responseBody);
    });
});