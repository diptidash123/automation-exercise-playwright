import {test,expect} from '@playwright/test';

test('verify login with invalid credentials', async({browser})=>
{
    // Create an isolated browser context and a page for this test.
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

    // Navigate to the login page.
    await page.getByText('Signup / Login').click();

    // Confirm the login form heading is displayed.
    await expect(page.getByText('Login to your account')).toBeVisible();

    // Fill in the login form with intentionally invalid credentials.
    const loginForm = page.locator('.login-form');
    await expect(loginForm).toBeVisible();
    await loginForm.getByPlaceholder('Email Address').fill('avery.kimriye.qa2026233@example.com');
    await loginForm.getByPlaceholder('Password').fill('Test12345@');
    await loginForm.getByRole('button', { name: 'Login' }).click();

    // Verify that the site displays its invalid-credentials message.
    const errormessage=await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();

    // Read and print the error message text.
    const errormessageText=await page.getByText('Your email or password is incorrect!').textContent();
    console.log("The error message for invalid credentials is : " + errormessageText);


});