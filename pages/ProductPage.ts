import type { Locator, Page } from '@playwright/test';

// Product details page, with the cart badge from the top bar.
export class ProductPage {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  readonly addToCartButton: Locator;
  readonly cartCount: Locator;
  readonly notice: Locator;

  constructor(readonly page: Page) {
    this.name = page.getByTestId('product-name');
    this.price = page.getByTestId('unit-price');
    this.quantity = page.getByTestId('quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.cartCount = page.getByTestId('cart-quantity');
    this.notice = page.getByRole('alert');
  }

  async open(productId: string) {
    await this.page.goto(`/product/${productId}`);
    await this.name.waitFor();
    return this;
  }

  async addToCart(quantity = 1) {
    await this.quantity.fill(String(quantity));
    await this.addToCartButton.click();
  }
}
