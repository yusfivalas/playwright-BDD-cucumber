import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '@support/world';

Given('I am on the login page', async function (this: CustomWorld) {
  await this.loginPage.navigate();
});

Given('I am logged in as {string}', async function (this: CustomWorld, username: string) {
  await this.loginPage.login(username);
  await this.loginPage.assertInventoryPageVisible();
});

When('I enter username {string} and password {string}', async function (
  this: CustomWorld,
  username: string,
  password: string
) {
  await this.loginPage.fillCredentials(username, password);
});

When('I click the login button', async function (this: CustomWorld) {
  await this.loginPage.clickLogin();
});

Then('I should be redirected to the inventory page', async function (this: CustomWorld) {
  await this.loginPage.assertInventoryPageVisible();
});

Then('I should see an error message', async function (this: CustomWorld) {
  await this.loginPage.assertErrorMessageVisible();
});

When('I click logout', async function (this: CustomWorld) {
  await this.inventoryPage.clickLogout();
});

Then('I should be on the login page', async function (this: CustomWorld) {
  await this.loginPage.assertLoginPageVisible();
});
