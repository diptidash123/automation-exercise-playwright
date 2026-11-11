// Import Playwright's API test runner and assertion library.
// The built-in `request` fixture below provides an HTTP request context without opening a browser.
import { test, expect } from '@playwright/test'

// Account data is stored outside the test so the complete user payload can be reused and maintained centrally.
import userData from '../../test-data/users.json'

test.describe('Automation Exercise - Create User Account API', () => {

    test('Create a user account with valid details', async ({ request }) => {
        // Read the account fields used to create a new user.
        const user = userData.validUser;

        // Send a form-encoded POST request to the account-creation endpoint.
        // The API test calls Playwright's request fixture directly; it does not use a page object.
        const response = await request.post(
            'https://automationexercise.com/api/createAccount',
            {
                form:
                 {
                    name: user.name,
                    email: user.email,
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

        // Verify the HTTP transport succeeded, then parse the JSON response.
        expect(response.status()).toBe(200);
        const responseBody = await response.json();

        // Validate the API-level result: responseCode 201 means the account was created.
        expect(responseBody.responseCode).toBe(201);
        expect(responseBody.message).toBe('User created!');

        // Print the response for diagnostic output in the test report/console.
        console.log('Create Account API Response:', responseBody);
    });

});