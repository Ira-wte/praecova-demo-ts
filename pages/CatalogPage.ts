import type { Locator, Page, Response } from '@playwright/test';

const isProductList = (response: Response) => new URL(response.url()).pathname === '/products';

// Home page of the shop: product grid, search and sorting.
export class CatalogPage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly sortSelect: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;

  constructor(readonly page: Page) {
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.sortSelect = page.getByTestId('sort');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
  }

  async open() {
    await this.page.goto('/');
    await this.productNames.first().waitFor();
    return this;
  }

  async search(text: string) {
    await this.searchInput.fill(text);
    const response = this.page.waitForResponse((r) => r.url().includes('/products/search'));
    await this.searchButton.click();
    await response;
  }

  async sortBy(value: string) {
    const response = this.page.waitForResponse(isProductList);
    await this.sortSelect.selectOption(value);
    await response;
  }

  async prices() {
    const texts = await this.productPrices.allInnerTexts();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
