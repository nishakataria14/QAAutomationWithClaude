# QA Automation With Claude

Browser and API test automation using Node.js and Playwright (Chromium, Chrome, Firefox, WebKit).

## Setup

```bash
npm install
npx playwright install
cp .env.example .env   # optional: set BASE_URL
```

## Commands

| Command                                                   | Purpose                          |
| --------------------------------------------------------- | -------------------------------- |
| `npm test`                                                | Run all tests on all browsers    |
| `npm run test:headed`                                     | Run with a visible browser       |
| `npm run test:ui`                                         | Playwright UI mode               |
| `npm run test:chromium` / `chrome` / `firefox` / `webkit` | Run on a single browser          |
| `npm run codegen`                                         | Record a test by clicking around |
| `npm run report`                                          | Open the HTML report             |
| `npm run lint` / `npm run format`                         | ESLint / Prettier                |

## Structure

- `tests/` — spec files (UI and API)
- `pages/` — page objects
- `fixtures/` — custom Playwright fixtures
- `utils/` — helpers and test data (faker)
- `.github/workflows/playwright.yml` — CI on push and pull request

## More QA tooling

- **Accessibility:** `@axe-core/playwright` (`npm run test:a11y`)
- **API + schema validation:** Playwright `request` and `ajv` (`npm run test:api`)
- **Visual regression:** `toHaveScreenshot`, tagged `@visual`; refresh baselines with `npm run test:update-snapshots`. Baselines are per-OS, so CI skips `@visual`.
- **Data-driven tests:** CSV files in `test-data/` via `utils/csvReader.js`
- **Reports:** HTML, JUnit (`test-results/junit.xml`) and Allure (`npm run allure:generate`, then `npm run allure:open`; needs Java)
- **Quality gates:** ESLint, Prettier, TypeScript typecheck (`npm run typecheck`), Husky + lint-staged pre-commit hook

## Reports

`npm run test:full` runs everything and produces: Playwright HTML (`npm run report`), Allure (`npm run allure:open`), JUnit XML and JSON in `test-results/`, and a summary in `reports/summary.md` / `reports/summary.html`. Extra checks: mobile Chrome/Safari projects, performance budgets (`npm run test:perf`), console-error and broken-link health tests.
