# Playwright + Cucumber BDD — Portfolio Project

This is a UI automation testing portfolio project built with Playwright, Cucumber.js, and TypeScript.
Target application: **SauceDemo** (https://www.saucedemo.com).

---

## Quick Reference

| Item            | Detail                          |
|-----------------|---------------------------------|
| Language        | TypeScript                      |
| Test Framework  | Playwright ~1.44+               |
| BDD Framework   | Cucumber.js ~10.x               |
| Node version    | >= 18                           |
| CI/CD           | GitHub Actions                  |
| Target App      | SauceDemo                       |

---

## Project Structure

```
playwright-cucumber-bdd/
├── .claude/SKILL.md        ← Full conventions and code templates
├── .github/workflows/      ← GitHub Actions CI
├── src/
│   ├── features/           ← Gherkin .feature files
│   ├── steps/              ← Step definitions (TypeScript)
│   ├── pages/              ← Page Object Model classes
│   └── support/            ← World and Hooks
├── reports/                ← Generated test reports
├── cucumber.js             ← Cucumber configuration
├── tsconfig.json
└── package.json
```

---

## Key Conventions (Summary)

- **Feature files**: one file per page/feature, always tagged (`@smoke`, `@regression`, `@login`, `@cart`, `@checkout`)
- **Step definitions**: delegate all selectors to POM — never put locators in step files
- **POM classes**: `PascalCase` filenames, `camelCase` methods, `private readonly` selectors
- **Hooks**: browser launched in `Before`, screenshot on failure + browser closed in `After`
- **Commits**: Conventional Commits format (`feat:`, `fix:`, `test:`, `chore:`)

> For full conventions, code templates, and configuration examples, read `.claude/SKILL.md`.

---

## Available npm Scripts

```bash
npm test                  # Run all scenarios
npm run test:smoke        # Run @smoke tests only
npm run test:regression   # Run @regression tests only
npm run test:inventory    # Run @inventory tests only
npm run test:cart         # Run @cart tests only
npm run test:checkout     # Run @checkout tests only
npm run test:headed       # Run in headed browser mode
```

---

## SauceDemo Test Accounts

| Username                  | Password       | Purpose               |
|---------------------------|----------------|-----------------------|
| `standard_user`           | `secret_sauce` | Happy path            |
| `locked_out_user`         | `secret_sauce` | Negative test         |
| `problem_user`            | `secret_sauce` | UI bug scenarios      |
| `performance_glitch_user` | `secret_sauce` | Slow response testing |

---

## Known SUT Defects

These scenarios encode behaviour SauceDemo *should* exhibit but currently does not. They run as part of the regular suite and **fail every time the defect is still present** — a red CI build is the intended signal that the SUT has not been fixed.

| Scenario                                       | Feature file                | Expected behaviour                                            | Actual behaviour                              |
|------------------------------------------------|-----------------------------|---------------------------------------------------------------|-----------------------------------------------|
| Cannot proceed to checkout with empty cart     | `src/features/cart.feature` | Checkout button is disabled when the cart contains no items.  | Button stays enabled and proceeds to step 1.  |

When SauceDemo fixes a defect, the corresponding scenario will start passing on its own — no test code change required.