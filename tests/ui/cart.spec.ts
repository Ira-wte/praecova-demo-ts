import { expect, test } from '../../fixtures/pageFixtures.ts';

test.describe('cart', { tag: '@ui' }, () => {
  test(
    'add product to cart updates the badge',
    { tag: '@smoke' },
    async ({ productPage, productInStock }) => {
      await productPage.open(productInStock.id);
      await expect(productPage.name).toHaveText(productInStock.name);

      await productPage.addToCart(2);

      await expect(productPage.notice).toContainText('added to shopping cart');
      await expect(productPage.cartCount).toHaveText('2');
    },
  );
});
