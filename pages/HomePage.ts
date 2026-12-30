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
        const queueFullNotice = this.page.getByRole('heading', {
            name: 'This website is under heavy load (queue full)'
        });

        for (let attempt = 0; attempt < 3; attempt++) {
            if (await queueFullNotice.isVisible()) {
                if (attempt === 2) {
                    break;
                }

                await this.page.waitForTimeout(2000);
                await this.page.goto('/');
                continue;
            }

            await this.signupLoginLink.click();

            if (!(await queueFullNotice.isVisible())) {
                return;
            }
        }

        throw new Error(
            'Could not open Signup / Login because the application returned its queue-full page after 3 attempts.'
        );
    }

    // Utilization: return whether the homepage's main image is currently visible.
    async isHomePageImageVisible(): Promise<boolean>
    {
        return await this.homePageImage.isVisible();
    }
}