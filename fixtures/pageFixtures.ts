import { CatalogPage } from '../pages/CatalogPage.ts';
import { ProductPage } from '../pages/ProductPage.ts';
import { test as apiTest } from './apiFixtures.ts';

type PageFixtures = {
  catalog: CatalogPage;
  productPage: ProductPage;
};

export const test = apiTest.extend<PageFixtures>({
  catalog: async ({ page }, use) => {
    await use(await new CatalogPage(page).open());
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
});

export { expect } from '@playwright/test';
