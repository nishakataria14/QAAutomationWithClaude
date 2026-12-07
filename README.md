# QA Automation With Claude

Browser test automation using Node.js and Playwright.

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test                 # all browsers, headless
npm run test:headed      # visible browser
npm run test:chromium    # Chromium only
npm run test:chrome      # Google Chrome only
npm run report           # open HTML report
```

Tests live in `tests/`. Config is in `playwright.config.js`. Copy `.env.example` to `.env` to set `BASE_URL`.
