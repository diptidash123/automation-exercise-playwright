import { test, expect } from '@playwright/test';

test('verify successful login', async ({ browser }) => {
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

    //products and product details
    await page.getByText(' Products').click();
    await page.locator('iframe[name="aswift_3"]').contentFrame().getByRole('button', { name: 'Close ad' }).click();
    await page.getByText('View Product').first().click();
    //await expect (page.getByText('Category')).toBeVisible();
    await expect(page.getByText('Blue Top')).toBeVisible();
    await expect(page.getByText('Category: Women > Tops')).toBeVisible();
    await expect(page.getByText('Rs. 500')).toBeVisible();
    await expect(page.getByText('Availability: In Stock')).toBeVisible();
    await expect(page.getByText('Condition: New')).toBeVisible();
    await expect(page.getByText('Brand: Polo')).toBeVisible();

    await page.locator('[class="btn btn-default cart"]').click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    const cartLink = page.getByRole('link', { name: 'Cart' });
    await expect(cartLink).toBeVisible();
    await cartLink.click();
    await page.getByText('Proceed To Checkout').click();
    // Verify the checkout page and proceed to payment.
    await expect(page.getByText('Checkout')).toBeVisible();
    await page.getByRole('link', { name: 'Place Order' }).click();
    await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
    await page.locator('[name="name_on_card"]').fill('Avery Kimriye');
    await page.locator('[name="card_number"]').fill('1234 5678 9012 3456');
    await page.locator('[name="cvc"]').fill('123');
    await page.locator('[name="expiry_month"]').fill('12');
    await page.locator('[name="expiry_year"]').fill('2026');
    await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
    //await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
    await expect(page.getByText('Order Placed!')).toBeVisible();
    await page.getByRole('link', { name: 'Continue' }).click();

});