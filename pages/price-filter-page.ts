import { expect, type Locator, type Page } from '@playwright/test';

export class PriceFilterPage {
  readonly page: Page;
  readonly minimumPriceSlider: Locator;
  readonly maximumPriceSlider: Locator;
  readonly productPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.minimumPriceSlider = page.getByRole('slider', { name: 'ngx-slider', exact: true });
    this.maximumPriceSlider = page.getByRole('slider', { name: 'ngx-slider-max' });
    this.productPrices = page.locator('[data-test="product-price"]');
  }

  async open() {
    await this.page.goto('/');
  }

  async setMinimumPrice(value: number) {
    await this.setSliderValue(this.minimumPriceSlider, value);
  }

  async setMaximumPrice(value: number) {
    await this.setSliderValue(this.maximumPriceSlider, value);
  }

  private async setSliderValue(slider: Locator, target: number) {
    if (!Number.isInteger(target) || target < 0 || target > 200) {
      throw new Error('Price slider value must be an integer between 0 and 200.');
    }

    let current = Number(await slider.getAttribute('aria-valuenow'));

    while (current !== target) {
      const key = target > current ? 'ArrowRight' : 'ArrowLeft';
      await slider.press(key);

      const updated = Number(await slider.getAttribute('aria-valuenow'));

      if (updated === current) {
        throw new Error(`Could not move the price slider from ${current} to ${target}.`);
      }

      current = updated;
    }
  }
}

