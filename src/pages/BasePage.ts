import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  protected readonly cartBadge: Locator;
  protected readonly cartLink: Locator;
  protected readonly burgerMenuButton: Locator;
  protected readonly burgerMenu: Locator;
  protected readonly logoutLink: Locator;

  constructor(protected page: Page) {
    this.cartBadge        = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink         = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.burgerMenu       = page.locator('.bm-menu');
    this.logoutLink       = page.locator('[data-test="logout-sidebar-link"]');
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async openBurgerMenu() {
    await this.burgerMenuButton.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async assertCartBadgeCount(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async assertCartBadgeNotVisible() {
    await expect(this.cartBadge).not.toBeVisible();
  }

  async assertMenuItemVisible(text: string) {
    await expect(this.burgerMenu.getByText(text, { exact: true })).toBeVisible();
  }
}
