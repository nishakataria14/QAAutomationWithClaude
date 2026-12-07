# Test Plan

## Scope

In scope: UI flows, accessibility, API contract, visual regression, performance budgets and page health for the target set in `BASE_URL`. Out of scope: load testing, security penetration testing, real-device testing.

## Approach

- Playwright (Node.js) across Chromium, Chrome, Firefox, WebKit, Pixel 7 and iPhone 14 emulation.
- Page Object Model in `pages/`, shared fixtures in `fixtures/`, data in `test-data/`.
- Tags: `@visual`, `@perf` for selective runs.

## Environments

Local Windows machine and GitHub Actions (Ubuntu). Target URL via `.env` (`BASE_URL`).

## Entry / exit criteria

- Entry: dependencies installed, browsers installed, target reachable.
- Exit: all P0/P1 tests pass, no open Blocker/Critical bugs, reports generated.

## Deliverables

| Report            | Location                                     | Command                                   |
| ----------------- | -------------------------------------------- | ----------------------------------------- |
| Playwright HTML   | `playwright-report/`                         | `npm run report`                          |
| Allure            | `allure-report/`                             | `npm run allure:generate` / `allure:open` |
| JUnit / JSON      | `test-results/`                              | produced by every run                     |
| Execution summary | `reports/summary.md`, `reports/summary.html` | `npm run report:summary`                  |
| Exploratory scan  | `reports/findings.json`                      | `node scripts/explore-findings.js`        |
| Bug reports       | `docs/bug-reports/`                          | copy `BUG-TEMPLATE.md`                    |
| Traceability      | `docs/traceability-matrix.md`                | manual update                             |

## Bug workflow

New, Confirmed, In progress, Fixed, Verified. Severity (impact) and priority (urgency) are set separately; see the template.

## Risks

Third-party sample site can change and break tests; visual baselines are OS-specific; network-dependent tests can be flaky.
