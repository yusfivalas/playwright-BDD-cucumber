# Playwright + Cucumber BDD — Portfolio Project

> End-to-end UI automation framework built with **Playwright**, **Cucumber.js**, and **TypeScript** — demonstrating BDD practices, Page Object Model architecture, runtime configuration, and CI/CD integration.

[![CI](https://github.com/your-username/playwright-BDD-portfolio/actions/workflows/test.yml/badge.svg)](https://github.com/your-username/playwright-BDD-portfolio/actions)

---

## What This Project Demonstrates

| Skill                | Implementation                                                                |
|----------------------|-------------------------------------------------------------------------------|
| BDD / Gherkin        | Human-readable scenarios that bridge QA and business stakeholders             |
| Page Object Model    | `BasePage` for shared header components; per-page subclasses for specifics    |
| TypeScript           | Strict typing across pages, steps, and world context; typed `ItemSlug` union  |
| Path Aliases         | `@pages/`, `@steps/`, `@support/` resolved at runtime via `tsconfig-paths`    |
| Cucumber World       | Lazy-instantiated POM getters keyed off the per-scenario browser page         |
| Custom Parameters    | `defineParameterType` validates Gherkin args (e.g. `{sortOrder}`) at parse    |
| Failure Artifacts    | Screenshot auto-attached to the Cucumber report on any failing scenario       |
| Tagging Strategy     | `@smoke` / `@regression` plus per-feature scopes for flexible CI control      |
| CI/CD                | GitHub Actions matrix (Node 18 + 20) with Playwright-browser cache            |

---

## Tech Stack

| Layer          | Tool                                   | Version |
|----------------|----------------------------------------|---------|
| Language       | TypeScript                             | ~5.x    |
| Test Framework | Playwright                             | ~1.44+  |
| BDD Framework  | Cucumber.js                            | ~10.x   |
| Runtime        | Node.js                                | >= 18   |
| CI/CD          | GitHub Actions                         | —       |
| Target App     | [SauceDemo](https://www.saucedemo.com) | —       |

---

## Architecture

```
src/
├── features/                  ← Gherkin scenarios (business language, no tech detail)
├── steps/                     ← Step definitions — delegate all actions to POM
├── pages/
│   ├── BasePage.ts            ← Shared header (cart badge, burger menu, logout)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts       ← extends BasePage; typed ItemSlug union
│   ├── CartPage.ts            ← extends BasePage
│   └── CheckoutPage.ts
└── support/
    ├── config.ts              ← Env-driven BASE_URL, password, headless, timeouts
    ├── world.ts               ← Typed Cucumber World with lazy POM getters
    ├── parameter-types.ts     ← Custom Cucumber parameter types (e.g. {sortOrder})
    └── hooks.ts               ← Before/After: browser lifecycle + failure screenshot
```

**Key design decisions:**

- Step definitions contain **zero selectors** — maintainability is enforced structurally, not by convention.
- `CustomWorld` exposes lazy POM getters; every step has full IDE autocompletion and type safety with no boilerplate init.
- Shared header concerns (cart badge, navigation, logout) live in `BasePage` to keep page-specific files focused.
- Configuration is centralized in [`src/support/config.ts`](src/support/config.ts) and reads from env vars (`BASE_URL`, `HEADLESS`, `DEFAULT_PASSWORD`) so the suite can target any SauceDemo mirror without code changes.
- Failure screenshots attach to the Cucumber HTML report automatically — no manual debugging setup required.

---

## Scenario Coverage

The suite ships with **30 scenarios / 147 steps** across 4 features.

| Feature   | Sample scenarios                                                           | Tags                              |
|-----------|----------------------------------------------------------------------------|-----------------------------------|
| Login     | Valid credentials / invalid credentials / locked-out / empty fields        | `@smoke @login`, `@regression`    |
| Login     | `performance_glitch_user` can still log in despite slow response           | `@regression @login`              |
| Inventory | Burger menu navigation; sort by name & price (asc/desc)                    | `@regression @inventory`          |
| Inventory | `standard_user` sees distinct images vs `problem_user` sees identical ones | `@regression @inventory`          |
| Cart      | Add / remove single & multiple items; cart persistence; continue shopping  | `@smoke @cart`, `@regression`     |
| Checkout  | Complete checkout flow; subtotal/tax/total verification                    | `@smoke @checkout`                |
| Checkout  | Validation errors for missing first name, last name, postal code           | `@regression @checkout`           |

---

## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
npm test                  # Full suite (every scenario)
npm run test:smoke        # Smoke tests only (@smoke)
npm run test:regression   # Regression tests only (@regression)
npm run test:login        # Scenarios tagged @login
npm run test:inventory    # Scenarios tagged @inventory
npm run test:cart         # Scenarios tagged @cart
npm run test:checkout     # Scenarios tagged @checkout
npm run test:headed       # Headed browser — useful for local debugging
```

Reports are generated in `reports/cucumber-report.html` (and `cucumber-report.json`) after each run.

### Environment overrides

```bash
BASE_URL=https://staging.saucedemo.com npm test     # Point at a different host
HEADLESS=false npm test                             # Same as test:headed
DEFAULT_PASSWORD=other_secret npm test              # Override the default login password
```

---

## Tagging Strategy

| Tag           | Meaning                                                                                  |
|---------------|------------------------------------------------------------------------------------------|
| `@smoke`      | Minimal happy-path coverage — quick confidence check                                     |
| `@regression` | Full behavioural coverage including edge cases and validation                            |
| `@login`, `@inventory`, `@cart`, `@checkout` | Page/feature scopes for targeted runs                     |

---

## Known SUT Defects

Some scenarios encode behaviour SauceDemo *should* exhibit but currently does not. They run as part of the regular suite and **fail every time the defect is still present** — a red CI build is the intended signal that the SUT has not been fixed. When SauceDemo fixes a defect, the scenario flips back to green automatically with no test code change.

| Scenario                                       | Feature file                | Expected behaviour                                            | Actual behaviour                              |
|------------------------------------------------|-----------------------------|---------------------------------------------------------------|-----------------------------------------------|
| Cannot proceed to checkout with empty cart     | `src/features/cart.feature` | Checkout button is disabled when the cart contains no items.  | Button stays enabled and proceeds to step 1.  |

---

## CI/CD

The GitHub Actions workflow runs on every push and pull request to `main`:

1. Checks out the repo across a Node 18 + Node 20 matrix.
2. Installs dependencies via `npm ci`.
3. Caches Playwright browsers keyed on the installed Playwright version — only re-downloads when the version changes.
4. Executes the full Cucumber suite (`npm test`).
5. Uploads the HTML + JSON reports as build artifacts (retained 7 days, named per Node version).

No manual trigger needed — every merge is validated automatically.

---

## Project Conventions

- **Feature files** — written for a business reader; no CSS selectors, no implementation detail.
- **Step definitions** — one action or assertion per step; always `async/await`; always delegate to POM.
- **POM classes** — `private readonly` locators at the top; one method per meaningful user action; shared header concerns inherited from `BasePage`.
- **Configuration** — read env vars through [`src/support/config.ts`](src/support/config.ts), never directly from `process.env` inside POM or step files.
- **Commits** — Conventional Commits format: `feat:`, `fix:`, `test:`, `chore:`.

---

*Built by [Yusfi Krismon](mailto:yusfikrismon@gmail.com) as a QA automation portfolio project.*
