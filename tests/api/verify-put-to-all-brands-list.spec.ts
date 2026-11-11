// API-only test: Playwright's request fixture sends HTTP calls without a browser or page objects.
import { test , expect } from '@playwright/test'

test.describe('Automation Exercise - Brands List API Method Validation', () =>
     {

    test('Send PUT request to the brands list endpoint', async ({ request }) => 
        {
            // Send PUT to the brands-list endpoint to observe its response for this HTTP method.
            const response = await request.put("https://automationexercise.com/api/brandsList");

            //verify the status code
            expect(response.status()).toBe(200);

            // Parse and log the payload; this test currently does not assert its contents.
            const responseBody = await response.json();
            console.log(responseBody);

        });


    });