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
    // Close the ad if it appears; continue normally if it does not.
    const adHandlingDeadline = Date.now() + 2000;
    let adDismissed = false;
    while (Date.now() < adHandlingDeadline && !adDismissed) {
        for (const frame of page.frames()) {
            if (!frame.name().startsWith('aswift_')) {
                continue;
            }

            const closeAdButton = frame.getByRole('button', { name: 'Close ad' });
            if (await closeAdButton.isVisible()) {
                await closeAdButton.click();
                adDismissed = true;
                break;
            }
        }

        if (!adDismissed) {
            await page.waitForTimeout(100);
        }
    }
    const blueTopProduct = page.locator('.product-image-wrapper').filter({ hasText: 'Blue Top' });
    await blueTopProduct.hover();
    await blueTopProduct.locator('a.add-to-cart').first().click();
    await page.getByText('Continue Shopping').click();

    const menTshirtProduct = page.locator('.product-image-wrapper').filter({ hasText: 'Men Tshirt' });
    await menTshirtProduct.hover();
    await menTshirtProduct.locator('a.add-to-cart').first().click();
    await page.getByText('Continue Shopping').click();
    const cartLink = page.getByRole('link', { name: 'Cart' });

    await expect(cartLink).toBeVisible();
    await cartLink.click();

    // Verify that the products are added to the cart successfully.
    const visibleCart = await page.getByText('Shopping Cart').isVisible();
    expect(visibleCart).toBeTruthy();
    console.log("The products are added to the cart successfully: " + visibleCart);

    // await expect(page.getByText('Blue Top')).toBeVisible();
    // await expect(page.getByText('Men Tshirt')).toBeVisible();

    // await expect(page.getByText('Rs. 500')).toBeVisible();
    // await expect(page.getByText('Rs. 400')).toBeVisible();
    // await expect(page.getByRole('button', { name: '1' })).toBeVisible();
    // await expect(page.getByRole('button', { name: '1' })).toBeVisible();
    // await expect(page.getByText('Rs. 500')).toBeVisible();
    // await expect(page.getByText('Rs. 400')).toBeVisible();

await expect(page.getByText('Blue Top')).toBeVisible();
await expect(page.getByText('Men Tshirt')).toBeVisible();

const blueTopRow = page.locator('tr').filter({ hasText: 'Blue Top' });
await expect(blueTopRow).toContainText('Rs. 500');
await expect(blueTopRow).toContainText('1');

const menTshirtRow = page.locator('tr').filter({ hasText: 'Men Tshirt' });
await expect(menTshirtRow).toContainText('Rs. 400');
await expect(menTshirtRow).toContainText('1');

});