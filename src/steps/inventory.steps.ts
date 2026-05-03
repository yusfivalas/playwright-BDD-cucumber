import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@support/world';
import type { SortOrder } from '@support/parameter-types';

When('I open the burger menu', async function (this: CustomWorld) {
  await this.inventoryPage.openBurgerMenu();
});

When('I sort items by {string}', async function (this: CustomWorld, option: string) {
  await this.inventoryPage.sortBy(option);
});

Then('I should see {string} in the menu', async function (this: CustomWorld, item: string) {
  await this.inventoryPage.assertMenuItemVisible(item);
});

Then('the items should be sorted alphabetically {sortOrder}', async function (this: CustomWorld, order: SortOrder) {
  await this.inventoryPage.assertItemsSortedAlphabetically(order);
});

Then('the items should be sorted by price {sortOrder}', async function (this: CustomWorld, order: SortOrder) {
  await this.inventoryPage.assertItemsSortedByPrice(order);
});

Then('all product images should be distinct', async function (this: CustomWorld) {
  const distinctSources = await this.inventoryPage.getDistinctImageSources();
  expect(distinctSources.length).toBeGreaterThan(1);
});

Then('all product images should share the same source', async function (this: CustomWorld) {
  const distinctSources = await this.inventoryPage.getDistinctImageSources();
  expect(distinctSources.length).toBe(1);
});
