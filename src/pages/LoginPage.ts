import { Page, Locator, expect } from '@playwright/test';
import { config } from '@support/config';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(private page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton   = page.locator('[data-test="login-button"]');
    this.errorMessage  = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto(config.baseUrl);
  }

  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password = config.defaultPassword) {
    await this.navigate();
    await this.fillCredentials(username, password);
    await this.clickLogin();
  }

  async assertInventoryPageVisible() {
    await expect(this.page).toHaveURL(/.*inventory/);
  }

  async assertErrorMessageVisible() {
    await expect(this.errorMessage).toBeVisible();
  }

  async assertLoginPageVisible() {
    await expect(this.usernameInput).toBeVisible();
  }
}
