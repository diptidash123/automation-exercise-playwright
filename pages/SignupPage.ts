// Page object that groups signup, account, and address locators and actions.

import { Page, Locator } from '@playwright/test';

export class SignupPage 
{

    // Declaration: define the page reference and reusable locator properties.
    readonly page: Page;

    // Declaration: locators for the new-user signup form.
    readonly newUserSignupHeading: Locator;
    readonly signupForm: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;

    // Declaration: locators for account details.
    readonly loginForm: Locator;
    readonly accountInformationHeading: Locator;
    readonly titleRadioButton: Locator;
    readonly passwordInput: Locator;

    // Declaration: locator for the duplicate-email validation message.
    readonly existingEmailError: Locator;

    // Declaration: locators for date-of-birth dropdowns.
    readonly dayDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;

    // Declaration: locators for newsletter and promotional opt-ins.
    readonly newsletterCheckbox: Locator;
    readonly offersCheckbox: Locator;

    // Declaration: locators for contact and address fields.
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly address1Input: Locator;
    readonly address2Input: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileInput: Locator;

    readonly createAccountButton: Locator;

    // Initialization: receive the current Playwright page and build locators scoped to it.
    constructor(page: Page) 
    {

        this.page = page;

        // Locate the new-user form heading and scope the initial signup fields to that form.
        this.newUserSignupHeading = page.getByText('New User Signup!');

        this.signupForm = page.locator('.signup-form');

        this.nameInput = this.signupForm.getByPlaceholder('Name');

        this.emailInput = this.signupForm.getByPlaceholder('Email Address');

        this.signupButton = this.signupForm.getByRole('button', { name: 'Signup' });

        // Locate the account-information form and its fields.
        this.loginForm = page.locator('.login-form');

        this.accountInformationHeading = this.loginForm.getByText('Enter Account Information');

        this.titleRadioButton = this.loginForm.locator('[name="title"]').last();

        this.passwordInput = this.loginForm.locator('#password');

        // Locate birth-date selectors and email preference checkboxes.
        this.dayDropdown = this.loginForm.locator('#days');
        this.monthDropdown = this.loginForm.locator('#months');
        this.yearDropdown = this.loginForm.locator('#years');

        this.newsletterCheckbox = this.loginForm.locator('#newsletter');

        this.offersCheckbox = this.loginForm.locator('#optin');

        // Locate address/contact fields and the final account-creation button.
        this.firstNameInput = this.loginForm.locator('#first_name');

        this.lastNameInput = this.loginForm.locator('#last_name');

        this.companyInput = this.loginForm.locator('#company');

        this.address1Input = this.loginForm.locator('#address1');

        this.address2Input = this.loginForm.locator('#address2');

        this.countryDropdown = this.loginForm.locator('#country');

        this.stateInput = this.loginForm.locator('#state');

        this.cityInput = this.loginForm.locator('#city');

        this.zipcodeInput = this.loginForm.locator('#zipcode');

        this.mobileInput = this.loginForm.locator('#mobile_number');

        this.createAccountButton = this.loginForm.getByRole('button', {name: 'Create Account'});

        // Locate account-details heading and duplicate-email error message for assertions.
        this.accountInformationHeading = page.getByText('Enter Account Information');

        this.existingEmailError = page.getByText('Email Address already exist!');
    }

    // Utilization: enter the name and email in the initial signup form.
    async enterSignupDetails(name: string, email: string): Promise<void> 
    {

        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
    }

    // Utilization: submit the initial signup form to proceed to account details.
    async clickSignup(): Promise<void> 
    {
        await this.signupButton.click();
    }

    // Utilization: select the title, set password and date of birth, and opt into emails.
    async enterAccountInformation(): Promise<void> 
    {

        await this.titleRadioButton.check();
        await this.passwordInput.fill('AveryKim#2026');
        await this.dayDropdown.selectOption('11');
        await this.monthDropdown.selectOption('January');
        await this.yearDropdown.selectOption('1998');
        await this.newsletterCheckbox.check();
        await this.offersCheckbox.check();
    }

    // Utilization: fill the user's name, company, and address details.
    async enterAddressInformation(): Promise<void> 
    {

        await this.firstNameInput.fill('Avery');
        await this.lastNameInput.fill('Kimriye');
        await this.companyInput.fill('Kim Design Group');
        await this.address1Input.fill('33 Orchard Road');
        await this.address2Input.fill('Level 4');
        await this.countryDropdown.selectOption('Singapore');
        await this.stateInput.fill('Central Region');
        await this.cityInput.fill('Singapore');
        await this.zipcodeInput.fill('238895');
        await this.mobileInput.fill('+6561234567');
    }

    // Utilization: submit the completed account and address information.
    async clickCreateAccount(): Promise<void> 
    {
        await this.createAccountButton.click();
    }

    // Utilization: retrieve the duplicate-email error text for a detailed assertion.
    async getExistingEmailError(): Promise<string | null>
     {
        return await this.existingEmailError.textContent();
    }
}