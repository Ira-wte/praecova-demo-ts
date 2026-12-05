// UI layer: only the flows a customer would notice first if they broke.
import { expect, test } from '../../fixtures/pageFixtures.ts';

test.describe('catalog', { tag: '@ui' }, () => {
  test('search shows only matching products', { tag: '@smoke' }, async ({ catalog }) => {
    await catalog.search('pliers');

    await expect(catalog.productNames.first()).toBeVisible();
    for (const name of await catalog.productNames.allInnerTexts()) {
      expect(name.toLowerCase()).toContain('pliers');
    }
  });

  test('sort by price low to high', async ({ catalog }) => {
    await catalog.sortBy('price,asc');

    await expect(catalog.productPrices.first()).toBeVisible();
    const prices = await catalog.prices();
    expect(prices).toEqual(prices.toSorted((a, b) => a - b));
  });
});
