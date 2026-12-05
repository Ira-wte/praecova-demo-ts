// API layer: fast, no browser. These run first and catch most data bugs.
import { expect } from '@playwright/test';
import { test, type Product } from '../../fixtures/apiFixtures.ts';

const PRODUCT_FIELDS = ['id', 'name', 'price', 'in_stock', 'is_rental', 'category', 'brand'];

type Page<T> = { current_page: number; per_page: number; total: number; data: T[] };

test.describe('products API', { tag: '@api' }, () => {
  test('product list is paginated', { tag: '@smoke' }, async ({ api }) => {
    const response = await api.get('/products', { params: { page: 1 } });

    expect(response.status()).toBe(200);
    const body = (await response.json()) as Page<Product>;
    expect(body.current_page).toBe(1);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.length).toBeLessThanOrEqual(body.per_page);
    expect(body.total).toBeGreaterThanOrEqual(body.data.length);
  });

  test('every product has the fields the shop needs', async ({ api }) => {
    const response = await api.get('/products', { params: { page: 1 } });
    const { data } = (await response.json()) as Page<Record<string, unknown>>;

    for (const product of data) {
      const missing = PRODUCT_FIELDS.filter((field) => !(field in product));
      expect(missing, `${String(product.name)}: missing fields`).toEqual([]);
      expect(product.price, `${String(product.name)}: price`).toBeGreaterThan(0);
    }
  });

  for (const term of ['pliers', 'hammer', 'saw']) {
    test(`search returns only matching products [${term}]`, async ({ api }) => {
      const response = await api.get('/products/search', { params: { q: term } });
      const body = (await response.json()) as Page<Product>;

      expect(body.total).toBeGreaterThan(0);
      for (const { name } of body.data) {
        expect(name.toLowerCase()).toContain(term);
      }
    });
  }

  test('search with no match returns empty list', async ({ api }) => {
    const response = await api.get('/products/search', { params: { q: 'no-such-tool-xyz' } });

    expect(response.status()).toBe(200);
    const body = (await response.json()) as Page<Product>;
    expect(body.total).toBe(0);
    expect(body.data).toEqual([]);
  });

  test('sort by price ascending', async ({ api }) => {
    const response = await api.get('/products', { params: { sort: 'price,asc', page: 1 } });
    const { data } = (await response.json()) as Page<Product>;

    const prices = data.map((p) => p.price);
    expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  });

  test('unknown product returns 404', async ({ api }) => {
    const response = await api.get('/products/does-not-exist');

    expect(response.status()).toBe(404);
  });
});
