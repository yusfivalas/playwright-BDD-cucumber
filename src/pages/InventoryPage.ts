import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/BasePage';

export type ItemSlug =
  | 'sauce-labs-backpack'
  | 'sauce-labs-bike-light'
  | 'sauce-labs-bolt-t-shirt'
  | 'sauce-labs-fleece-jacket'
  | 'sauce-labs-onesie'
  | 'test.allthethings()-t-shirt-(red)';

export class InventoryPage extends BasePage {
  private readonly sortDropdown: Locator;
  private readonly itemNames: Locator;
  private readonly itemPrices: Locator;
  private readonly itemImages: Locator;
  private readonly addToCartButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.sortDropdown     = page.locator('[data-test="product-sort-container"]');
    this.itemNames        = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices       = page.locator('[data-test="inventory-item-price"]');
    this.itemImages       = page.locator('.inventory_item_img img');
    this.addToCartButtons = page.locator('[data-test^="add-to-cart-"]');
  }

  private addButtonFor(slug: ItemSlug): Locator {
    return this.page.locator(`[data-test="add-to-cart-${slug}"]`);
  }

  private removeButtonFor(slug: ItemSlug): Locator {
    return this.page.locator(`[data-test="remove-${slug}"]`);
  }

  async addItemToCart(slug: ItemSlug) {
    await this.addButtonFor(slug).click();
  }

  async addNItemsToCart(n: number) {
    for (let i = 0; i < n; i++) {
      await this.addToCartButtons.nth(i).click();
    }
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption({ label: option });
  }

  async assertItemsSortedAlphabetically(order: 'ascending' | 'descending') {
    const names = await this.itemNames.allTextContents();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    if (order === 'descending') sorted.reverse();
    expect(names).toEqual(sorted);
  }

  async assertItemsSortedByPrice(order: 'ascending' | 'descending') {
    const priceTexts = await this.itemPrices.allTextContents();
    const prices = priceTexts.map(t => parseFloat(t.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);
    if (order === 'descending') sorted.reverse();
    expect(prices).toEqual(sorted);
  }

  async assertItemButtonState(slug: ItemSlug, state: 'add' | 'remove') {
    const target = state === 'add' ? this.addButtonFor(slug) : this.removeButtonFor(slug);
    await expect(target).toBeVisible();
  }

  async getDistinctImageSources(): Promise<string[]> {
    const sources = await this.itemImages.evaluateAll(
      (imgs) => imgs.map((img) => (img as HTMLImageElement).src)
    );
    return [...new Set(sources)];
  }
}
