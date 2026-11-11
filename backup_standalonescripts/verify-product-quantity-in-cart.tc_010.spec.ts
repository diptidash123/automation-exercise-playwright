import { test, expect } from '@playwright/test';

test('verify product quantity in cart', async ({ browser }) => {
    // Change this value to set how many units of the product to add to the cart.
    const quantityToAdd = 4;
    if (!Number.isSafeInteger(quantityToAdd) || quantityToAdd < 1) {
        throw new Error(`quantityToAdd must be a positive integer; received "${quantityToAdd}".`);
    }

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

    // Remove any previous Men Tshirt entry so this run starts with a known cart state.
    await page.getByRole('link', { name: 'Cart' }).click();
    const existingMenTshirtRows = page.locator('tr').filter({ hasText: 'Men Tshirt' });
    while (await existingMenTshirtRows.count() > 0) {
        const existingRow = existingMenTshirtRows.first();
        await existingRow.locator('.cart_quantity_delete').click({ force: true });
        await expect(existingRow).toHaveCount(0);
    }

    // Open the products page.
    await page.locator('.shop-menu a[href="/products"]').click();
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

    // Open the Men Tshirt details and set the requested quantity directly.
    const menTshirtProduct = page.locator('.product-image-wrapper').filter({ hasText: 'Men Tshirt' });
    await menTshirtProduct.locator('a[href*="product_details"]').first().click();
    const quantityInput = page.locator('#quantity');
    await expect(quantityInput).toBeVisible();
    await quantityInput.fill(String(quantityToAdd));
    await page.getByRole('button', { name: 'Add to cart' }).click();
    const continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    await expect(continueShoppingButton).toBeVisible();
    await continueShoppingButton.click();
    const cartLink = page.getByRole('link', { name: 'Cart' });

    await expect(cartLink).toBeVisible();
    await cartLink.click();

    // Verify that the products are added to the cart successfully.
    const visibleCart = await page.getByText('Shopping Cart').isVisible();
    expect(visibleCart).toBeTruthy();
    console.log("The products are added to the cart successfully: " + visibleCart);

    const menTshirtRows = page.locator('tr').filter({ hasText: 'Men Tshirt' });
    await expect(menTshirtRows.first()).toContainText('Rs. 400');
    const cartQuantityTexts = await menTshirtRows.locator('.cart_quantity button').allTextContents();
    const actualQuantity = cartQuantityTexts.reduce((total, quantityText) => {
        const quantity = Number(quantityText.trim());
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
            throw new Error(`Unexpected quantity value in cart: "${quantityText}".`);
        }
        return total + quantity;
    }, 0);
    expect(actualQuantity).toBe(quantityToAdd);

    await page.locator('[class="fa fa-times"]').click();



});