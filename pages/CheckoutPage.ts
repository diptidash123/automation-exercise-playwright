
import { Page, Locator } from '@playwright/test';

// Page Object Model for checkout, payment, and order-confirmation actions.
export class CheckoutPage {
    // Declarations: page reference and reusable locators for each checkout stage.
    readonly page: Page;

    readonly proceedToCheckoutButton: Locator;
    readonly checkoutHeading: Locator;
    readonly placeOrderLink: Locator;

    readonly paymentHeading: Locator;
    readonly nameOnCardInput: Locator;
    readonly cardNumberInput: Locator;
    readonly cvcInput: Locator;
    readonly expiryMonthInput: Locator;
    readonly expiryYearInput: Locator;
    readonly payAndConfirmButton: Locator;

    readonly orderPlacedMessage: Locator;
    readonly continueButton: Locator;

    // Initialization: store the current page and create locators for checkout elements.
    constructor(page: Page) {
        this.page = page;

        this.proceedToCheckoutButton =
            page.getByText('Proceed To Checkout', { exact: true });

        this.checkoutHeading =
            page.getByText('Checkout', { exact: true });

        this.placeOrderLink =
            page.getByRole('link', { name: 'Place Order' });

        this.paymentHeading =
            page.getByRole('heading', { name: 'Payment' });

        this.nameOnCardInput = page.locator('[name="name_on_card"]');
        this.cardNumberInput = page.locator('[name="card_number"]');
        this.cvcInput = page.locator('[name="cvc"]');
        this.expiryMonthInput = page.locator('[name="expiry_month"]');
        this.expiryYearInput = page.locator('[name="expiry_year"]');

        this.payAndConfirmButton =
            page.getByRole('button', { name: 'Pay and Confirm Order' });

        this.orderPlacedMessage =
            page.getByText('Order Placed!', { exact: true });

        this.continueButton =
            page.getByRole('link', { name: 'Continue', exact: true });
    }

    // Utilization: move from the cart to the checkout details page.
    async proceedToCheckout(): Promise<void> {
        await this.proceedToCheckoutButton.click();
    }

    // Utilization: choose Place Order to open the payment form.
    async placeOrder(): Promise<void> {
        await this.placeOrderLink.click();
    }

    // Utilization: fill all payment fields using values provided by the test.
    async enterPaymentDetails(
        name: string,
        cardNumber: string,
        cvc: string,
        expiryMonth: string,
        expiryYear: string
    ): Promise<void> {
        await this.nameOnCardInput.fill(name);
        await this.cardNumberInput.fill(cardNumber);
        await this.cvcInput.fill(cvc);
        await this.expiryMonthInput.fill(expiryMonth);
        await this.expiryYearInput.fill(expiryYear);
    }

    // Utilization: submit payment and place the order.
    async confirmPayment(): Promise<void> {
        await this.payAndConfirmButton.click();
    }

    // Utilization: leave the confirmation screen after the order is placed.
    async continueAfterOrder(): Promise<void> {
        await this.continueButton.click();
    }
}