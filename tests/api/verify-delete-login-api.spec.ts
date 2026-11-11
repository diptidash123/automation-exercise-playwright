// Playwright's request fixture sends API calls directly without opening a browser.
import { test , expect } from '@playwright/test'

test.describe('Automation Exercise - Login API Method Validation', () =>
     {

    test('Verify DELETE is rejected by the login endpoint', async ({ request }) => 
        {
            // Send DELETE to the login-verification endpoint to check how this unsupported method is handled.
            const response = await request.delete('https://automationexercise.com/api/verifyLogin');
            //verify the status code
            expect(response.status()).toBe(200);
            // Parse the payload and check the API-level response code (distinct from the HTTP status).
            const resposnsebody = await response.json();
            expect(resposnsebody.responseCode).toBe(405);
            // Print the response for diagnostic output.
            console.log(resposnsebody);
        });
    });