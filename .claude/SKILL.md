---
name: playwright-cucumber-bdd
description: >
  Complete guide for Yusfi's Playwright + Cucumber.js + TypeScript automation testing portfolio project.
  Use this skill whenever Yusfi asks for help related to:
  - Creating or editing .feature files (Gherkin scenarios)
  - Creating or editing step definitions (TypeScript)
  - Project folder structure
  - cucumber.js and playwright.config.ts configuration
  - Setting up or debugging GitHub Actions workflows
  - Creating Page Object Model (POM) classes
  - Troubleshooting Cucumber or Playwright errors
  Also trigger when Yusfi mentions: "feature file", "step def", "scenario", "Given/When/Then",
  "cucumber", "playwright", "BDD", "saucedemo", "hooks", "world", "POM".
---

# Playwright + Cucumber BDD — Portfolio Project

## Tech Stack

| Layer          | Tool            | Version  |
|----------------|-----------------|----------|
| Language       | TypeScript      | ~5.x     |
| Test Framework | Playwright      | ~1.44+   |
| BDD Framework  | Cucumber.js     | ~10.x    |
| Target App     | SauceDemo       | https://www.saucedemo.com |
| CI/CD          | GitHub Actions  | —        |
| Runtime        | Node.js         | >= 18    |

---

## Project Folder Structure

```
playwright-cucumber-bdd/
├── .claude/
│   └── SKILL.md                      ← Claude Code skill reference
├── .github/
│   └── workflows/
│       └── test.yml                  ← GitHub Actions CI workflow
├── src/
│   ├── features/                     ← Gherkin .feature files
│   │   ├── login.feature
│   │   ├── cart.feature
│   │   └── checkout.feature
│   ├── steps/                        ← Step definitions (TypeScript)
│   │   ├── login.steps.ts
│   │   ├── cart.steps.ts
│   │   └── checkout.steps.ts
│   ├── pages/                        ← Page Object Model (POM)
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   └── CheckoutPage.ts
│   └── support/
│       ├── world.ts                  ← Cucumber World (shared browser context)
│       └── hooks.ts                  ← Before/After hooks
├── reports/                          ← Generated test reports (gitignored)
├── CLAUDE.md                         ← Auto-read by Claude Code
├── cucumber.js                       ← Cucumber configuration
├── playwright.config.ts              ← Playwright configuration
├── tsconfig.json
├── package.json
└── README.md
```

---

## Coding Conventions

### Feature Files (Gherkin)

- Language: **English** (BDD standard)
- One `.feature` file per feature/page
- Use `Background:` for steps repeated across all scenarios in a file
- Required tags: `@smoke`, `@regression`, `@login`, `@cart`, `@checkout`
- Scenario titles must be descriptive and written in plain business language

```gherkin
@smoke @login
Feature: User Login
  As a registered user
  I want to login to SauceDemo
  So that I can access the product inventory

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I enter username "standard_user" and password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page

  Scenario: Failed login with invalid credentials
    When I enter username "invalid_user" and password "wrong_pass"
    And I click the login button
    Then I should see an error message
```

### Step Definitions

- File naming: `src/steps/<feature-name>.steps.ts`
- Always use `async/await`
- Access browser and page via `this` (Cucumber World pattern) — type as `CustomWorld`
- Never put selectors directly in steps — always delegate to POM
- Keep steps atomic: one action or assertion per step

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';

Given('I am on the login page', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.navigate();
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
```

### Page Object Model (POM)

- File naming: `src/pages/<PageName>.ts` — PascalCase
- Constructor always receives `page: Page` from Playwright
- Method names: camelCase, descriptive (`clickLoginButton`, not `clickBtn`)
- Selectors: stored as `private readonly` properties at the top of the class
- Each meaningful user action should be a dedicated method

```typescript
import { Page, Locator, expect } from '@playwright/test';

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
    await this.page.goto('https://www.saucedemo.com');
  }

  async fillCredentials(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async assertInventoryPageVisible() {
    await expect(this.page).toHaveURL(/.*inventory/);
  }

  async assertErrorMessageVisible() {
    await expect(this.errorMessage).toBeVisible();
  }
}
```

### Cucumber World

- File: `src/support/world.ts`
- Stores `browser`, `page`, and shared POM instances across steps
- Always use `setWorldConstructor` from Cucumber

```typescript
import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, Page, chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export class CustomWorld extends World {
  browser!: Browser;
  page!: Page;
  loginPage!: LoginPage;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
```

### Hooks

- File: `src/support/hooks.ts`
- `Before`: launch browser, create new page
- `After`: take screenshot on failure, close browser

```typescript
import { Before, After, Status } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from './world';

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: true });
  this.page    = await this.browser.newPage();
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }
  await this.browser.close();
});
```

---

## Configuration Files

### cucumber.js

```javascript
module.exports = {
  default: {
    require:       ['src/support/*.ts', 'src/steps/*.ts'],
    requireModule: ['ts-node/register'],
    paths:         ['src/features/**/*.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    parallel: 1,
  },
};
```

### tsconfig.json

```json
{
  "compilerOptions": {
    "target":            "ES2020",
    "module":            "commonjs",
    "strict":            true,
    "esModuleInterop":   true,
    "resolveJsonModule": true,
    "outDir":            "dist",
    "baseUrl":           ".",
    "paths": {
      "@pages/*":   ["src/pages/*"],
      "@steps/*":   ["src/steps/*"],
      "@support/*": ["src/support/*"]
    }
  },
  "include": ["src/**/*"]
}
```

### package.json (scripts section)

```json
{
  "scripts": {
    "test":            "cucumber-js",
    "test:smoke":      "cucumber-js --tags @smoke",
    "test:regression": "cucumber-js --tags @regression",
    "test:headed":     "HEADLESS=false cucumber-js"
  }
}
```

---

## GitHub Actions Workflow

File: `.github/workflows/test.yml`

```yaml
name: Playwright Cucumber BDD Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps chromium

      - name: Run Cucumber tests
        run: npm test

      - name: Upload test report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: cucumber-report
          path: reports/
          retention-days: 7
```

---

## SauceDemo Test Data

| Username                  | Password       | Notes                        |
|---------------------------|----------------|------------------------------|
| `standard_user`           | `secret_sauce` | Normal user — happy path     |
| `locked_out_user`         | `secret_sauce` | Locked user — negative test  |
| `problem_user`            | `secret_sauce` | User with UI bugs            |
| `performance_glitch_user` | `secret_sauce` | User with slow response time |

---

## Scenario Coverage Plan

| Feature  | Scenario                    | Tag                     |
|----------|-----------------------------|-------------------------|
| Login    | Valid login                 | `@smoke @login`         |
| Login    | Invalid credentials         | `@regression @login`    |
| Login    | Locked out user             | `@regression @login`    |
| Cart     | Add item to cart            | `@smoke @cart`          |
| Cart     | Remove item from cart       | `@regression @cart`     |
| Checkout | Complete checkout flow      | `@smoke @checkout`      |
| Checkout | Missing info validation     | `@regression @checkout` |

---

## General Rules

- Commit message format: follow Conventional Commits (`feat:`, `fix:`, `test:`, `chore:`)
- Every PR must pass GitHub Actions before merging to `main`
- Do not hardcode credentials in step definitions — use data tables or environment variables
- Keep `.feature` files free from technical implementation details — write for a business reader
- Screenshots on failure are automatically captured by the After hook