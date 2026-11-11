// Page object for homepage elements and navigation actions.

import { Page, Locator } from '@playwright/test';

export class HomePage 
{
    // Declarations: keep the browser page and reusable homepage element locators.
    readonly page: Page;
    readonly homePageImage: Locator;
    readonly signupLoginLink: Locator;

    // Initialization: receive the Playwright page and initialize this page object's fields.
    constructor(page: Page) 
    {
        this.page = page;
        this.homePageImage = page.locator('img[alt="Website for automation practice"]');
        this.signupLoginLink = page.getByRole('link', {name: 'Signup / Login'});
    }

    // Utilization: navigate to the homepage; '/' resolves against the configured baseURL.
    async navigateToHome(): Promise<void> 
    {
        await this.page.goto('/');
    }

    // Utilization: click the reusable Signup / Login link locator.
    async openSignupLogin(): Promise<void> 
    {
        await this.signupLoginLink.click();
    }

    // Utilization: return whether the homepage's main image is currently visible.
    async isHomePageImageVisible(): Promise<boolean>
    {
        return await this.homePageImage.isVisible();
    }
}