import { test, expect } from '@playwright/test';

test.describe('Automation Exercise - User Registration', () => {

    test.only('TC_REG_001 - Verify successful user registration', async ({ page }) => {

        // Navigate to application
        await page.goto('/');

        // Verify application home page
        await expect(page).toHaveTitle(/Automation Exercise/i);
        await expect(page).toHaveURL(/automationexercise\.com/);
        await expect(page.locator('img[alt="Website for automation practice"]')).toBeVisible();

        // Navigate to Signup / Login page
        await page.getByText('Signup / Login').click();

        // Verify new user signup section
        await expect(page.getByText('New User Signup!')).toBeVisible();

        // Enter new user details
        const signupForm = page.locator('.signup-form');
        await signupForm.getByPlaceholder('Name').fill('Avery Kimriye');
        await signupForm.getByPlaceholder('Email Address').fill('avery.kimriye.qa2026233@example.com');
        await signupForm.getByRole('button', { name: 'Signup' }).click();

        // Verify account information section
        const loginForm = page.locator('.login-form');
        await expect(loginForm.getByText('Enter Account Information')).toBeVisible();

        // Fill account information
        await loginForm.locator('[name="title"]').last().check();
        await loginForm.locator('#password').fill('AveryKim#2026');

        // Select date of birth
        await loginForm.locator('#days').selectOption('11');
        await loginForm.locator('#months').selectOption('January');
        await loginForm.locator('#years').selectOption('1998');

        // Select newsletter and special offers
        await loginForm.locator('#newsletter').check();
        await loginForm.locator('#optin').check();

        // Fill address information
        await loginForm.locator('#first_name').fill('Avery');
        await loginForm.locator('#last_name').fill('Kim');
        await loginForm.locator('#company').fill('Kim Design Group');
        await loginForm.locator('#address1').fill('33 Orchard Road');
        await loginForm.locator('#address2').fill('Level 4');
        await loginForm.locator('#country').selectOption('Singapore');
        await loginForm.locator('#state').fill('Central Region');
        await loginForm.locator('#city').fill('Singapore');
        await loginForm.locator('#zipcode').fill('238895');
        await loginForm.locator('#mobile_number').fill('+6561234567');

        // Submit registration form
        await loginForm.getByRole('button', { name: 'Create Account' }).click();

        // Verify account creation
        await expect(page.getByText('Account Created!')).toBeVisible();

        // Continue to home page
        await page.getByRole('link', { name: 'Continue' }).click();

        // Verify logged-in user
        await expect(page.getByText('Logged in as Avery Kimriye')).toBeVisible();

        // Delete account - Test cleanup
        await page.getByRole('link', { name: 'Delete Account' }).click();
        await expect(page.getByText('Account Deleted!')).toBeVisible();
        await page.getByRole('link', { name: 'Continue' }).click();

    });

});