
import { Page, Locator } from '@playwright/test';

// Page Object Model for login-related elements and actions.
export class LoginPage 
{

    // Declaration: store the Playwright page and reusable locators for the login screen.
    readonly page: Page;

    // Declaration: locators for the heading, form, credential fields, button, and error message.
    readonly loginHeading: Locator;
    readonly loginForm: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    // Initialization: receive the current page and create locators used by this page object.
    constructor(page: Page) 
    {

        this.page = page;

        // Locate the heading that confirms the login page is open.
        this.loginHeading =
            page.getByText('Login to your account');

        // Scope the credential fields and login button to the login form.
        this.loginForm = page.locator('.login-form');

        // Locate the email and password inputs by their placeholders.
        this.emailInput =
            this.loginForm.getByPlaceholder('Email Address');

        this.passwordInput =
            this.loginForm.getByPlaceholder('Password');

        // Locate the button that submits the login form.
        this.loginButton = this.loginForm.getByRole('button', {name: 'Login'});

        // Locate the message displayed when credentials are not accepted.
        this.errorMessage = page.getByText('Your email or password is incorrect!');
    }

    // Utilization: fill the email and password fields with the supplied credentials.
    async enterLoginCredentials(email: string, password: string): Promise<void> 
    {

        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
    }

    // Utilization: submit the login form.
    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    // Utilization: perform the full login action by filling credentials and submitting.
    async login(email: string,password: string): Promise<void> 
    {
        const queueFullNotice = this.page.getByRole('heading', {
            name: 'This website is under heavy load (queue full)'
        });
        const loggedInLink = this.page.getByRole('link', { name: /Logout/i });
        const signupLoginLink = this.page.getByRole('link', { name: 'Signup / Login' });

        for (let attempt = 0; attempt < 3; attempt++) {
            if (await queueFullNotice.isVisible()) {
                if (attempt === 2) {
                    break;
                }

                await this.page.waitForTimeout(2000);
                await this.page.goto('/');

                if (await queueFullNotice.isVisible()) {
                    continue;
                }

                if (await loggedInLink.isVisible()) {
                    return;
                }

                await signupLoginLink.click();
                await this.loginHeading.waitFor({ state: 'visible' });
            }

            await this.enterLoginCredentials(email, password);
            await this.clickLogin();

            if (!(await queueFullNotice.isVisible())) {
                return;
            }
        }

        throw new Error(
            'Login could not complete because the application returned its queue-full page after 3 attempts.'
        );
    }

    // Utilization: read and return the invalid-credentials message text, if available.
    async getErrorMessage(): Promise<string | null> 
    {
        return await this.errorMessage.textContent();
    }

    // Utilization: return whether the login heading is currently visible.
    async loginHeadingIsVisible(): Promise<boolean>
    {
        return await this.loginHeading.isVisible();
    }

}