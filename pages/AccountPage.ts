// Page object for account creation/deletion confirmations and account-related actions.

import { Page, Locator } from '@playwright/test';

export class AccountPage 
{

    // Declaration: hold the current Playwright page and reusable account locators.
    readonly page: Page;

    // Declaration: locators for account status messages and navigation actions.
    readonly accountCreatedMessage: Locator;
    readonly continueButton: Locator;
    readonly deleteAccountLink: Locator;
    readonly accountDeletedMessage: Locator;
    readonly logoutLink: Locator;

    // Initialization: store the page and create locators used by this page object.
    constructor(page: Page) 
    {

        this.page = page;

        this.accountCreatedMessage = page.getByText(/ACCOUNT CREATED!/i);

        this.continueButton = page.getByRole('link', { name: 'Continue' });

        this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account' });

        this.accountDeletedMessage = page.getByText(/ACCOUNT DELETED!/i);

        this.logoutLink = page.getByText(' Logout');
    }

    // Utilization: return a locator for the logged-in message for the specified username.
    loggedInUser(username: string): Locator 
    {
        return this.page.getByText(`Logged in as ${username}`);
    }

    // Utilization: click Continue after account creation or deletion.
    async continueToHome(): Promise<void> 
    {
        await this.continueButton.click();
    }

    // Utilization: click the account deletion link.
    async deleteAccount(): Promise<void> 
    {
        await this.deleteAccountLink.click();
    }

    // Utilization: click Logout to end the current user's session.
    async clicklogout(): Promise<void>
    {
        await this.logoutLink.click();
    }
}
