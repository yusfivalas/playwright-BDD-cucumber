import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '@pages/BasePage';
import { ItemSlug } from '@pages/InventoryPage';

export class CartPage extends BasePage {
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly itemNames: Locator;
  private readonly itemPrices: Locator;

  constructor(page: Page) {
    super(page);
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton         = page.locator('[data-test="checkout"]');
    this.itemNames              = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices             = page.locator('[data-test="inventory-item-price"]');
  }

  async clickContinueShopping() {
    await this.continueShoppingButton.click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async removeItem(slug: ItemSlug) {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async assertItemVisible(name: string) {
    await expect(this.itemNames.filter({ hasText: name })).toBeVisible();
  }

  async assertItemNotVisible(name: string) {
    await expect(this.itemNames.filter({ hasText: name })).not.toBeVisible();
  }

  async assertItemPrice(price: string) {
    await expect(this.itemPrices.filter({ hasText: price })).toBeVisible();
  }

  async assertCheckoutButtonDisabled() {
    await expect(this.checkoutButton).toBeDisabled();
  }
}
