import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SignupPage } from '../pages/SignupPage';
import { AccountPage } from '../pages/AccountPage';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { ProductsMultiple } from '../pages/ProductsPage_Multiple';

// Define the custom fixture types.
type MyFixtures = 
{
    homePage: HomePage;
    signupPage: SignupPage;
    accountPage: AccountPage;
    loginPage: LoginPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    productsMultiple: ProductsMultiple;
};

// Extend Playwright's built-in test object with our custom fixtures.
export const test = base.extend<MyFixtures>
({

    homePage: async ({ page }, use) => 
    {
        const homePage = new HomePage(page);
        await use(homePage);
    },
    signupPage: async ({ page }, use) =>
    {
        const signupPage = new SignupPage(page);
        await use(signupPage);
    },
    accountPage: async ({ page }, use)=>
    {
        const accountPage = new AccountPage(page);
        await use(accountPage);
    },
    loginPage: async ({ page }, use) =>
    {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    productsPage: async ({ page }, use)=>
    {
        const productsPage = new ProductsPage(page);
        await use(productsPage);
    },
    cartPage: async ({ page }, use)=>
    {
        const cartPage = new CartPage(page);
        await use(cartPage);
    },
    checkoutPage: async ({ page }, use)=>
    {
          const checkoutpage = new CheckoutPage(page);
          await use(checkoutpage);
    },
    productsMultiple: async ({ page }, use)=>
    {
        const productsmultiple = new ProductsMultiple(page);
        await use(productsmultiple);
    }
});
// Export expect so test files can import both from this fixture module.
export { expect };