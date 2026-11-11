// API-only test: the request fixture sends a direct HTTP call; no page objects are used.
import { test, expect } from '@playwright/test'

test.describe('Automation Exercise - Products List API', () => {

    test('Retrieve the products list successfully', async ({ request }) => {

        // GET retrieves the products-list payload from the API.
        const response = await request.get("https://automationexercise.com/api/productsList");

        //verify the status code
        expect(response.status()).toBe(200);

        //verify the response body
        const responseBody = await response.json();

        // Verify the API-level success code, independently of the HTTP status.
        expect(responseBody.responseCode).toBe(200);
        // Log the response body for inspection in test output.
        console.log(responseBody);

    });


});