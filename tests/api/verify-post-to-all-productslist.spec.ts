// API-only test: the request fixture calls the endpoint directly without launching a browser.
import { test, expect } from '@playwright/test'

test.describe('Automation Exercise - Products List API Method Validation', () => {

    test('Verify POST is not allowed on the products list endpoint', async ({ request }) => {

        // POST to the products-list endpoint and check how it handles this HTTP method.
        const response = await request.post("https://automationexercise.com/api/productsList");

        //verify the status code
        expect(response.status()).toBe(200);

        //verify the response body
        const responseBody = await response.json();

        // The API's JSON responseCode indicates this method is not allowed on the endpoint.
        expect(responseBody.responseCode).toBe(405);
        // Log the body for additional diagnostic context.
        console.log(responseBody);

    });


});