
import { Page, Locator } from '@playwright/test';

// Page Object Model for product browsing, search, details, and quantity-based cart actions.
export class ProductsPage {
    // Declarations: page reference plus locators grouped by product-page purpose.
    readonly page: Page;

    readonly productsLink: Locator;
    readonly searchProductInput: Locator;
    readonly searchButton: Locator;
    readonly searchedProductsHeading: Locator;
    readonly viewProductLink: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly firstProductLink: Locator;
    readonly firstProductName: Locator;
    readonly category: Locator;
    readonly price: Locator;
    readonly availability: Locator;
    readonly condition: Locator;
    readonly brand: Locator;

    // Backward-compatible locator aliases used by existing product UI tests.
    readonly firstproductvisible: Locator;
    readonly categoryvisible: Locator;
    readonly pricevisible: Locator;
    readonly availabilityvisible: Locator;
    readonly conditionvisible: Locator;
    readonly brandvisible: Locator;
    readonly searchedproductsvisible: Locator;
    readonly viewproductvisible: Locator;

    // Initialization: store the page and bind each locator to the relevant page element.
    constructor(page: Page) {
        this.page = page;

        this.productsLink = page.locator('.shop-menu a[href="/products"]');
        this.searchProductInput = page.getByPlaceholder('Search Product');
        this.searchButton = page.locator('#submit_search');
        this.searchedProductsHeading = page.getByText('Searched Products', { exact: true });
        this.viewProductLink = page.getByText('View Product', { exact: true });

        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });

        this.firstProductLink = this.viewProductLink.first();
        this.firstProductName = page.getByText('Blue Top', { exact: true });
        this.category = page.getByText('Category: Women > Tops');
        this.price = page.getByText('Rs. 500', { exact: true });
        this.availability = page.getByText('Availability: In Stock');
        this.condition = page.getByText('Condition: New');
        this.brand = page.getByText('Brand: Polo');

        this.firstproductvisible = this.firstProductName;
        this.categoryvisible = this.category;
        this.pricevisible = this.price;
        this.availabilityvisible = this.availability;
        this.conditionvisible = this.condition;
        this.brandvisible = this.brand;
        this.searchedproductsvisible = this.searchedProductsHeading;
        this.viewproductvisible = this.viewProductLink;
    }

    // Utilization: navigate to the products listing.
    async openProductsPage(): Promise<void> {
        await this.productsLink.click();
    }

    // Utilization: open the first product's details page.
    async clickFirstProduct(): Promise<void> {
        await this.firstProductLink.click();
    }

    // Compatibility helper: keep older tests using clickProducts() working.
    async clickProducts(): Promise<void> {
        await this.openProductsPage();
    }

    // Utilization: search for the supplied product name.
    async searchProduct(productName: string): Promise<void> {
        await this.searchProductInput.fill(productName);
        await this.searchButton.click();
    }

    // Compatibility helper: delegate the legacy method name to searchProduct().
    async Searchproduct(productName: string): Promise<void> {
        await this.searchProduct(productName);
    }


    // Utilization: find a product card by name and open its details.
    async openProductDetails(productName: string): Promise<void> {
        const product = this.page
            .locator('.product-image-wrapper')
            .filter({ hasText: productName });

        await product.locator('a[href*="product_details"]').first().click();
    }

    // Utilization: validate and set a positive whole-number quantity on the details page.
    async setProductQuantity(quantity: number): Promise<void> {
        if (!Number.isSafeInteger(quantity) || quantity < 1) {
            throw new Error(`Quantity must be a positive integer. Received: ${quantity}`);
        }

        await this.quantityInput.fill(String(quantity));
    }

    // Utilization: set the requested quantity and add the product to the cart.
    async addProductToCartFromDetails(quantity: number): Promise<void> {
        await this.setProductQuantity(quantity);
        await this.addToCartButton.click();
    }

    // Utilization: add the currently open product to the cart.
    async addCurrentProductToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    // Utilization: dismiss the cart confirmation and resume browsing.
    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }
}

export { ProductsPage as ProductPage };