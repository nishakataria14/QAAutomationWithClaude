# Requirements Traceability Matrix

Maps each functionality to the automated tests that cover it. Update it whenever a test is added.

| ID     | Functionality                       | Test type      | Test file                                     | Browsers / devices | Notes                             |
| ------ | ----------------------------------- | -------------- | --------------------------------------------- | ------------------ | --------------------------------- |
| FUN-01 | Home page loads, title correct      | UI             | `tests/example.spec.js`                       | All 6 projects     |                                   |
| FUN-02 | Navigate to Get started / docs      | UI             | `tests/example.spec.js`, `tests/home.spec.js` | All 6 projects     | Page object `pages/HomePage.js`   |
| FUN-03 | Docs content present                | Data-driven    | `tests/data-driven.spec.js`                   | All 6 projects     | Data in `test-data/users.csv`     |
| FUN-04 | Accessibility (critical)            | Accessibility  | `tests/accessibility.spec.js`                 | All 6 projects     | See BUG-001 for moderate findings |
| FUN-05 | Public API returns valid post       | API            | `tests/api.spec.js`                           | All 6 projects     |                                   |
| FUN-06 | API response schema                 | API / contract | `tests/api-schema.spec.js`                    | All 6 projects     | Ajv                               |
| FUN-07 | Visual consistency of navigation    | Visual         | `tests/visual.spec.js`                        | 4 desktop projects | Per-OS baselines; skipped in CI   |
| FUN-08 | Page load performance               | Performance    | `tests/performance.spec.js`                   | All 6 projects     | Budgets: DCL < 5s, load < 10s     |
| FUN-09 | No console errors / failed requests | Health         | `tests/health.spec.js`                        | All 6 projects     |                                   |
| FUN-10 | No broken internal links            | Health         | `tests/health.spec.js`                        | All 6 projects     | First 15 unique links             |
