// Playwright's request fixture runs this API check without a browser or page objects.
import { test, expect } from '@playwright/test'

// Search endpoint under test: https://automationexercise.com/api/searchProduct
test.describe('Automation Exercise - Product Search API', () => {

    test('Verify search error when search_product is omitted', async ({ request }) => {

        // Omit the required search_product form field to test the missing-parameter response.
        const response = await request.post("https://automationexercise.com/api/searchProduct",
            {
            }
        )
        //verify the status code
        expect(response.status()).toBe(200);

        //Verify the responseBody
        const responseBody = await response.json();

        // The API reports missing input in its responseCode field in the JSON payload.
        expect(responseBody.responseCode).toBe(400);

        //Additonal verification API
        // // Verify products array
        // expect(responseBody.products).toBeDefined();
        // expect(Array.isArray(responseBody.products)).toBeTruthy();
        // expect(responseBody.products.length).toBeGreaterThan(0);

        // // Get the first product
        // const product = responseBody.products[0];

        // // Verify individual product details
        // expect(product).toHaveProperty('id', 1);
        // expect(product).toHaveProperty('name', 'Blue Top');
        // expect(product).toHaveProperty('price', 'Rs. 500');
        // expect(product).toHaveProperty('brand', 'Polo');

        // // Verify category object exists
        // expect(product.category).toBeDefined();
        // expect(typeof product.category).toBe('object');

        // // Verify category properties
        // expect(product.category).toHaveProperty('usertype');
        // expect(product.category).toHaveProperty('category');

        // // Print product details
        // console.log('Product ID:', product.id);
        // console.log('Product Name:', product.name);
        // console.log('Product Price:', product.price);
        // console.log('Product Brand:', product.brand);
        // console.log('Product Category:', JSON.stringify(product.category, null, 2));
        // Print the response body for diagnostic output.
        console.log(responseBody);

    });
});