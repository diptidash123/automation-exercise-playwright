// API-only test: Playwright's request fixture sends HTTP calls without a browser or page objects.
import { test , expect } from '@playwright/test'

test.describe('Automation Exercise - Brands List API', () =>
     {

    test('Retrieve all brands and verify H&M is included', async ({ request }) => 
        {
            // Send GET to retrieve the brands list from the endpoint.
            const response = await request.get("https://automationexercise.com/api/brandsList");

            //verify the status code
            expect(response.status()).toBe(200);

            //verify the responseBody
            const responseBody = await response.json();

            // Check the API-level success code and verify that the returned list includes H&M.
            expect(responseBody.responseCode).toBe(200);
            expect(responseBody.brands).toEqual(expect.arrayContaining([
                    expect.objectContaining({ brand: 'H&M' })
                ])
            );
            console.log(responseBody);

        });


    });