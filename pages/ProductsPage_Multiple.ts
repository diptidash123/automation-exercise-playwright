
import { Page, Locator } from '@playwright/test';

// Page Object Model for product listing actions used by cart tests.
export class ProductsMultiple {
    // Declarations: page reference and reusable locators for product navigation/search.
    readonly page: Page;

    readonly productsLink: Locator;
    readonly searchProductInput: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;
    readonly viewProductLink: Locator;

    // Initialization: store the page and create product-listing locators.
    constructor(page: Page) {
        this.page = page;

        this.productsLink = page.locator('.shop-menu a[href="/products"]');
        this.searchProductInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByText('Searched Products', { exact: true });
        this.viewProductLink = page.getByText('View Product', { exact: true });
    }

    // Utilization: open the products listing using its navigation link.
    async openProductsPage(): Promise<void> {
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

            await this.productsLink.click();

            if (!(await queueFullNotice.isVisible())) {
                return;
            }
        }

        throw new Error(
            'Could not open the products page because the application returned its queue-full page after 3 attempts.'
        );
    }

    // Utilization: enter a product name and submit the search form.
    async searchProduct(productName: string): Promise<void> {
        await this.searchProductInput.fill(productName);
        await this.searchButton.click();
    }

    // Utilization: hover over the named product card to reveal and click Add to cart.
    async addProductToCart(productName: string): Promise<void> {
        const product = this.page
            .locator('.product-image-wrapper')
            .filter({ hasText: productName });

        await product.hover();
        await product.locator('a.add-to-cart').first().click();
    }

    // Utilization: close the add-to-cart confirmation and return to product browsing.
    async continueShopping(): Promise<void> {
        await this.page.getByText('Continue Shopping', { exact: true }).click();
    }
}