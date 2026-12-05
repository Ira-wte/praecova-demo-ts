import { test as base, type APIRequestContext } from '@playwright/test';
import { settings } from '../settings.ts';

export type Product = {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
  is_rental: boolean;
};

type ApiFixtures = {
  api: APIRequestContext;
  productInStock: Product;
};

// Worker-scoped: one API client and one lookup per worker, like a pytest session fixture.
export const test = base.extend<object, ApiFixtures>({
  api: [
    async ({ playwright }, use) => {
      const api = await playwright.request.newContext({
        baseURL: settings.apiUrl,
        extraHTTPHeaders: { Accept: 'application/json' },
      });
      await use(api);
      await api.dispose();
    },
    { scope: 'worker' },
  ],

  // Test data comes from the API, not from IDs hard-coded in the tests.
  productInStock: [
    async ({ api }, use) => {
      const response = await api.get('/products', { params: { page: 1 } });
      if (!response.ok()) throw new Error(`GET /products: ${response.status()}`);
      const { data } = (await response.json()) as { data: Product[] };
      const product = data.find((p) => p.in_stock && !p.is_rental);
      if (!product) throw new Error('No product in stock on the first page: test data changed');
      await use(product);
    },
    { scope: 'worker' },
  ],
});
