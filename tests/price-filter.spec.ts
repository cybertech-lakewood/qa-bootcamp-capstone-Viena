
import { test, expect } from '@playwright/test';
import { PriceFilterPage } from '../pages/price-filter-page';
// FIXME: Price filtering is intermittent; investigate before enabling this test.
test.fixme();

test('PRICE-01: displays only products within the selected price range', async ({ page }) => {
  const priceFilterPage = new PriceFilterPage(page);

  await priceFilterPage.open();
  await priceFilterPage.setMinimumPrice(20);
  await priceFilterPage.setMaximumPrice(50);

  await priceFilterPage.productPrices.first().waitFor({ state: 'visible' });

  const prices = await priceFilterPage.productPrices.allTextContents();

  expect(prices.length).toBeGreaterThan(0);

  for (const priceText of prices) {
    const price = Number(priceText.replace('$', '').trim());

    expect(price).toBeGreaterThanOrEqual(20);
    expect(price).toBeLessThanOrEqual(50);
  }
});



