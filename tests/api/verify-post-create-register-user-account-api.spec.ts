// Import Playwright's API test runner and assertion library.
// The built-in `request` fixture below provides an HTTP request context without opening a browser.
import { test, expect } from '@playwright/test'

// Account data is stored outside the test so the complete user payload can be reused and maintained centrally.
import userData from '../../test-data/users.json'
import { generateUniqueEmail } from '../../utils/testDataGenerator'

test.describe('Automation Exercise - Create User Account API', () => {

    test('Create a user account with valid details', async ({ request }) => {
        // Reuse the valid account profile but generate a fresh email so repeated runs do not collide.
        const user = userData.validUser;
        const email = generateUniqueEmail();

        let accountCreated = false;
        try {
            // Send a form-encoded POST request to create the account through the API.
            const response = await request.post(
                'https://automationexercise.com/api/createAccount',
                {
                    form: {
                        name: user.name,
                        email,
                        password: user.password,
                        title: user.title,
                        birth_date: user.birth_date,
                        birth_month: user.birth_month,
                        birth_year: user.birth_year,
                        firstname: user.firstname,
                        lastname: user.lastname,
                        company: user.company,
                        address1: user.address1,
                        address2: user.address2,
                        country: user.country,
                        zipcode: user.zipcode,
                        state: user.state,
                        city: user.city,
                        mobile_number: user.mobile_number
                    }
                }
            );

            // Verify HTTP transport success and inspect the API-level result.
            expect(response.status()).toBe(200);
            const responseBody = await response.json();
            accountCreated = responseBody.responseCode === 201;

            expect(responseBody.responseCode).toBe(201);
            expect(responseBody.message).toBe('User created!');

            console.log('Create Account API Response:', responseBody);
        } finally {
            // Delete the transient test account so future runs start with a clean backend.
            if (accountCreated) {
                const deleteResponse = await request.delete(
                    'https://automationexercise.com/api/deleteAccount',
                    {
                        form: {
                            email,
                            password: user.password
                        }
                    }
                );

                expect(deleteResponse.status()).toBe(200);
                const deleteResponseBody = await deleteResponse.json();
                expect(deleteResponseBody.responseCode).toBe(200);
                expect(deleteResponseBody.message).toBe('Account deleted!');
            }
        }
    });

});