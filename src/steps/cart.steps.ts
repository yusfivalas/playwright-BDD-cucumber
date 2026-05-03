import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '@support/world';

Given('the cart is empty', async function (this: CustomWorld) {
  await this.inventoryPage.assertCartBadgeNotVisible();
});

When('I add the backpack item to the cart', async function (this: CustomWorld) {
  await this.inventoryPage.addItemToCart('sauce-labs-backpack');
});

When('I add {int} items to the cart', async function (this: CustomWorld, count: number) {
  await this.inventoryPage.addNItemsToCart(count);
});

When('I navigate to the cart page', async function (this: CustomWorld) {
  await this.inventoryPage.navigateToCart();
});

When('I remove the backpack from the cart page', async function (this: CustomWorld) {
  await this.cartPage.removeItem('sauce-labs-backpack');
});

When('I click continue shopping', async function (this: CustomWorld) {
  await this.cartPage.clickContinueShopping();
});

Then('the cart link should contain {string}', async function (this: CustomWorld, count: string) {
  await this.inventoryPage.assertCartBadgeCount(count);
});

Then('the cart badge should not be visible', async function (this: CustomWorld) {
  await this.cartPage.assertCartBadgeNotVisible();
});

Then('the cart should contain item {string}', async function (this: CustomWorld, name: string) {
  await this.cartPage.assertItemVisible(name);
});

Then('the cart item price should be {string}', async function (this: CustomWorld, price: string) {
  await this.cartPage.assertItemPrice(price);
});

Then('the cart should not contain item {string}', async function (this: CustomWorld, name: string) {
  await this.cartPage.assertItemNotVisible(name);
});

Then('the checkout button should be disabled', async function (this: CustomWorld) {
  await this.cartPage.assertCheckoutButtonDisabled();
});

Then('the backpack button should show {string}', async function (this: CustomWorld, label: string) {
  const state = label === 'Remove' ? 'remove' : 'add';
  await this.inventoryPage.assertItemButtonState('sauce-labs-backpack', state);
});
