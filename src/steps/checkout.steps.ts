import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '@support/world';

Given('I have added the backpack to the cart', async function (this: CustomWorld) {
  await this.inventoryPage.addItemToCart('sauce-labs-backpack');
});

Given('I have added the bike light to the cart', async function (this: CustomWorld) {
  await this.inventoryPage.addItemToCart('sauce-labs-bike-light');
});

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.inventoryPage.navigateToCart();
  await this.checkoutPage.clickCheckout();
});

When('I fill in checkout information with {string} {string} {string}', async function (
  this: CustomWorld,
  firstName: string,
  lastName: string,
  postalCode: string
) {
  await this.checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
});

When('I click continue', async function (this: CustomWorld) {
  await this.checkoutPage.clickContinue();
});

When('I click cancel', async function (this: CustomWorld) {
  await this.checkoutPage.clickCancel();
});

When('I complete the order', async function (this: CustomWorld) {
  await this.checkoutPage.clickFinish();
});

Then('I should see the order confirmation page', async function (this: CustomWorld) {
  await this.checkoutPage.assertOrderConfirmationVisible();
});

Then('I should see a checkout error message', async function (this: CustomWorld) {
  await this.checkoutPage.assertErrorMessageVisible();
});

Then('I should be on the cart page', async function (this: CustomWorld) {
  await this.checkoutPage.assertOnCartPage();
});

Then('I should see {string} in the order summary', async function (this: CustomWorld, name: string) {
  await this.checkoutPage.assertItemInSummary(name);
});

Then('the subtotal should be {string}', async function (this: CustomWorld, amount: string) {
  await this.checkoutPage.assertSubtotal(amount);
});

Then('the tax should be {string}', async function (this: CustomWorld, amount: string) {
  await this.checkoutPage.assertTax(amount);
});

Then('the order total should be {string}', async function (this: CustomWorld, amount: string) {
  await this.checkoutPage.assertTotal(amount);
});

Then('I should see the error {string}', async function (this: CustomWorld, message: string) {
  await this.checkoutPage.assertSpecificError(message);
});
