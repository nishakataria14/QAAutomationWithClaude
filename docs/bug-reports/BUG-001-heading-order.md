# BUG-001: Home page heading levels skip a level (heading-order)

| Field              | Value                                                              |
| ------------------ | ------------------------------------------------------------------ |
| ID                 | BUG-001                                                            |
| Status             | New (unverified by manual review; found by automated scan)         |
| Severity           | Minor                                                              |
| Priority           | P3                                                                 |
| Type               | Accessibility                                                      |
| Functionality      | Home page content structure / screen-reader navigation             |
| Reported by / date | QA automation scan / 2026-12-07                                    |
| Environment        | https://playwright.dev (sample target, third-party site)           |
| Browser / device   | Chromium desktop and Pixel 7 emulation                             |
| Related test       | `tests/accessibility.spec.js` (checks critical only, so it passes) |

## Summary

The axe-core rule `heading-order` ("Heading levels should only increase by one") reports 4 elements on the home page, on both desktop and mobile. One example is `<h3>Playwright Test</h3>`.

## Steps to reproduce

1. Open the home page `/`.
2. Run axe-core with tags `wcag2a`, `wcag2aa`, `wcag21aa`, `best-practice` (see `scripts/explore-findings.js`).
3. Inspect the `heading-order` result in `reports/findings.json`.

## Expected result

Heading levels descend in order (h1, then h2, then h3) without skipping, so the outline is logical.

## Actual result

4 headings are flagged as skipping a level. Impact reported by axe: moderate.

## Evidence

`reports/findings.json` (page `/`, viewports `desktop` and `mobile`).

## Functional relevance

Screen-reader users navigate by heading level. A skipped level makes the page outline harder to follow. It does not block any task, so severity is Minor. The page loads, renders and navigates correctly in all tested browsers.

## Suggested fix

Use the heading level that matches the document outline, and style with CSS instead of changing heading levels.

## Verification

Extend `tests/accessibility.spec.js` to fail on `moderate` impact, re-run, and confirm zero `heading-order` results.

## Notes

This is a best-practice finding from an automated tool and should be confirmed manually. The target is a public third-party site used as a sample, so this is a demonstration of the reporting process and not a defect in your own product.
