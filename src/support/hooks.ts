import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from '@support/world';
import { config } from '@support/config';

setDefaultTimeout(config.slowTimeoutMs);

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: config.headless });
  this.page    = await this.browser.newPage();
});

After(async function (this: CustomWorld, scenario) {
  if (this.page && scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }
  if (this.browser) {
    await this.browser.close();
  }
});
