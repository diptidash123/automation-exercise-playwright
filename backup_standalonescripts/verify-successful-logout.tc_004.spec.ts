import {test,expect} from '@playwright/test';

test('verify successful logout', async({browser})=>
{
    // Create an isolated browser context and page for the test.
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

    // Enter the credentials for the existing test account and submit the login form.
    const loginForm = page.locator('.login-form');
    await expect(loginForm).toBeVisible();
    await loginForm.getByPlaceholder('Email Address').fill('avery.kimriye.qa2026233@example.com');
    await loginForm.getByPlaceholder('Password').fill('AveryKim#2026');
    await loginForm.getByRole('button', { name: 'Login' }).click();

    // Optional ad dismissal; uncomment if an ad blocks interaction.
    //await page.locator('iframe[name="aswift_2"]').contentFrame().getByRole('button', { name: 'Close ad' }).click();

    // Verify that the existing test account is logged in.
    const visibleLoggedIn = await page.getByText('Logged in as Avery Kimriye').isVisible();
    expect(visibleLoggedIn).toBeTruthy();
    console.log("The 'Logged in as username' is visible: " + visibleLoggedIn);

    // Click Logout to end the authenticated session.
    await page.getByText(' Logout').click();

    // Confirm logout by checking that the login form is shown again.
    const visibleLogout = await page.getByText('Login to your account').isVisible();
    expect(visibleLogout).toBeTruthy();
    console.log("The user is logged out successfully: " + visibleLogout);
});