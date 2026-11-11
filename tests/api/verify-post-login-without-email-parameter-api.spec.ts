// Verify that the login endpoint reports an error when the required email form field is omitted.
import { test, expect } from '@playwright/test';
import userData from '../../test-data/users.json';

test.describe('Automation Exercise - Login API Missing Email Parameter', () => {

    test('Verify login error when email parameter is omitted', async ({ request }) => {
        // Reuse a known password from the shared user data, but intentionally omit the email field.
        const { password } = userData.validUser;

        // Call the endpoint directly with a partial form: AuthAPI.verifyLogin() requires both email and password,
        // so the raw request is needed to exercise this missing-email validation case.
        const response = await request.post('https://automationexercise.com/api/verifyLogin', {
            form: { password }
        });

        // HTTP status and the API's responseCode in the JSON body are separate values.
        expect(response.status()).toBe(200);

        // Parse the body and validate the API-level missing-parameter error.
        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(400);
        expect(responseBody.message).toBe('Bad request, email or password parameter is missing in POST request.');

        // Log the response body for diagnostics.
        console.log('Login API Response:', responseBody);


    });
});