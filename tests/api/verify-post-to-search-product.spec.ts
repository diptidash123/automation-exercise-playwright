// Playwright's request fixture sends the HTTP request directly; this API test uses no page objects.
import { test, expect } from '@playwright/test'

// Search endpoint under test: https://automationexercise.com/api/searchProduct
test.describe('Automation Exercise - Product Search API', () => {

    test('Search products by product name', async ({ request }) => {

        // Submit the product name as form data to the search endpoint.
        const response = await request.post("https://automationexercise.com/api/searchProduct",
            {
                form:
                {
                    search_product: "Blue top"
                }
            }
        )
        //verify the status code
        expect(response.status()).toBe(200);

        //Verify the responseBody
        const responseBody = await response.json();

        // Validate the API-level success code and that at least one product matched.
        expect(responseBody.responseCode).toBe(200);

        // Validate the returned products array and inspect its first result.
        expect(responseBody.products).toBeDefined();
        expect(Array.isArray(responseBody.products)).toBeTruthy();
        expect(responseBody.products.length).toBeGreaterThan(0);

        const product = responseBody.products[0];

        // Verify selected properties of the first matching product.
        expect(product).toHaveProperty('id', 1);
        expect(product).toHaveProperty('name', 'Blue Top');
        expect(product).toHaveProperty('price', 'Rs. 500');
        expect(product).toHaveProperty('brand', 'Polo');

        // Confirm category is an object containing the expected fields.
        expect(product.category).toBeDefined();
        expect(typeof product.category).toBe('object');

        expect(product.category).toHaveProperty('usertype');
        expect(product.category).toHaveProperty('category');

        // Print selected product details for test diagnostics.
        console.log('Product ID:', product.id);
        console.log('Product Name:', product.name);
        console.log('Product Price:', product.price);
        console.log('Product Brand:', product.brand);
        console.log('Product Category:', JSON.stringify(product.category, null, 2));

    });
});