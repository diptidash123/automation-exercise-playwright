// Verify that the login API accepts valid user credentials.
import { test, expect } from '@playwright/test';
// Reuse valid credentials from the shared test data file.
import userData from '../../test-data/users.json';
// AuthAPI is a reusable service wrapper that owns the login endpoint request logic.
import { AuthAPI } from '../../services/AuthAPI';

test.describe('Automation Exercise - Login API', () => {

    test('Verify login succeeds with valid credentials @smoke @regression ', async ({ request }) => {
        
        // Inject Playwright's API request context into the reusable service.
        const authAPI = new AuthAPI(request);

        // Read the account email and password from the validUser data record.
        const { email, password } = userData.validUser;

        // Call the service method to POST the credentials to the login-verification endpoint.
        const response = await authAPI.verifyLogin(email, password);

        // Check the HTTP status; this is separate from the API responseCode in the JSON body.
        expect(response.status()).toBe(200);

        // Parse the body and validate the API-level successful-login result.
        const responseBody = await response.json();

        expect(responseBody.responseCode).toBe(200);
        expect(responseBody.message).toBe('User exists!');

        // Print the response for test diagnostics.
        console.log('Login API Response:', responseBody);


    });
});