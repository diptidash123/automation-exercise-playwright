
import { Page, Locator } from '@playwright/test';

// Page Object Model for viewing and managing shopping-cart contents.
export class CartPage {
    // Declarations: page reference and locators for the cart navigation and table.
    readonly page: Page;

    readonly cartLink: Locator;
    readonly shoppingCartHeading: Locator;
    readonly cartTable: Locator;

    // Initialization: store the page and locate cart elements for reuse.
    constructor(page: Page) {
        this.page = page;

        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.shoppingCartHeading = page.getByText('Shopping Cart', { exact: true });
        this.cartTable = page.locator('#cart_info_table');
    }

    // Utilization: open the shopping cart from the site navigation.
    async openCart(): Promise<void> {
        await this.cartLink.click();
    }
    get allProductRows() {
        return this.page.locator('#cart_info_table tbody tr');
    }
    // Utilization: return the cart row matching a product name.
    productRow(productName: string): Locator {
        return this.cartTable.locator('tbody tr')
            .filter({ hasText: productName });
    }

    // Utilization: remove the named product from the cart.
    async removeProduct(productName: string): Promise<void> {
        const row = this.productRow(productName);
        await row.locator('.cart_quantity_delete').click();
    }

    // Utilization: read and convert the displayed quantity for a product to a number.
    async getProductQuantity(productName: string): Promise<number> {
        const row = this.productRow(productName);
        const quantityText = await row.locator('.cart_quantity button').textContent();

        return Number(quantityText?.trim());
    }
}