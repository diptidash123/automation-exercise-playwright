import {test,expect} from '@playwright/test';

test('verify registration with existing email', async({browser})=>
{
    // Create an isolated browser context and open a new page for this test.
    const context = await browser.newContext();
    const page = await context.newPage();

    // Open the Automation Exercise home page.
    await page.goto("https://www.automationexercise.com/");

    // Print the page title to the test output.
    console.log("The title of the webpage is : " + await page.title());

    // Confirm the home page's main practice image is visible.
    const visibleHome = await page.locator('img[alt="Website for automation practice"]').isVisible();
    expect(visibleHome).toBeTruthy();
    console.log("The home page is visible successfully: " + visibleHome);

    // Navigate to the signup and login page.
    await page.getByText('Signup / Login').click();

    // Confirm the new-user signup section is displayed.
    await expect(page.getByText('New User Signup!')).toBeVisible();

    // Fill and submit the existing new-user email form to start registration.
    const signupForm = page.locator('.signup-form');
    await expect(signupForm).toBeVisible();
    await signupForm.getByPlaceholder('Name').fill('Test User');
    await signupForm.getByPlaceholder('Email Address').fill('avery.kimriye.qa2026233@example.com');
    await signupForm.getByRole('button', { name: 'Signup' }).click();
    await expect(page.getByText('Email Address already exist!')).toBeVisible();
    const existingEmailMessage = await page.getByText('Email Address already exist!').textContent();
    console.log("The message for existing email is : " + existingEmailMessage);

});