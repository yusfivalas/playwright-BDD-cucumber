import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  private readonly checkoutButton: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly finishButton: Locator;
  private readonly completeHeader: Locator;
  private readonly errorMessage: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly itemNames: Locator;

  constructor(private page: Page) {
    this.checkoutButton  = page.locator('[data-test="checkout"]');
    this.firstNameInput  = page.locator('[data-test="firstName"]');
    this.lastNameInput   = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton  = page.locator('[data-test="continue"]');
    this.cancelButton    = page.locator('[data-test="cancel"]');
    this.finishButton    = page.locator('[data-test="finish"]');
    this.completeHeader  = page.locator('[data-test="complete-header"]');
    this.errorMessage    = page.locator('[data-test="error"]');
    this.subtotalLabel   = page.locator('[data-test="subtotal-label"]');
    this.taxLabel        = page.locator('[data-test="tax-label"]');
    this.totalLabel      = page.locator('[data-test="total-label"]');
    this.itemNames       = page.locator('[data-test="inventory-item-name"]');
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async assertOrderConfirmationVisible() {
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async assertErrorMessageVisible() {
    await expect(this.errorMessage).toBeVisible();
  }

  async assertSpecificError(message: string) {
    await expect(this.errorMessage).toHaveText(message);
  }

  async assertOnCartPage() {
    await expect(this.page).toHaveURL(/.*cart/);
  }

  async assertItemInSummary(name: string) {
    await expect(this.itemNames.filter({ hasText: name })).toBeVisible();
  }

  async assertSubtotal(amount: string) {
    await expect(this.subtotalLabel).toContainText(amount);
  }

  async assertTax(amount: string) {
    await expect(this.taxLabel).toContainText(amount);
  }

  async assertTotal(amount: string) {
    await expect(this.totalLabel).toContainText(amount);
  }
}
