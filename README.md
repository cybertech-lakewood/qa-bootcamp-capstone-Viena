# Toolshop Release 2.4 – QA Capstone

## Project Overview

This repository contains my QA testing work for the Toolshop Release 2.4 exercise. I tested product sorting, price filtering, product search and category filtering using manual testing and Playwright automation.

## Prerequisites

- Node.js
- Git
- Chromium browser (installed through Playwright)

## How to Run the Tests

From the project root, run these three commands:

```bash
npm install
npx playwright install chromium
npm test
```

The test suite uses Playwright with TypeScript.

To check API connectivity and retrieve the current product count, run:

```bash
npm run check
```

## Test Coverage

### Automated tests

The current automated suite contains:

- **Smoke test:** Checks that the Toolshop homepage loads successfully.
- **SEARCH-01:** Verifies that the product search API returns products matching the search term.
- **PRICE-01:** Checks that displayed products fall within a selected price range. This test is currently disabled using `test.fixme()` because of intermittent filtering behaviour.

### Manual tests

Manual testing covered:

- Sorting products by name and price in ascending and descending order.
- Sorting across product pages.
- Search behaviour, including no results, partial names, letter cases, spaces, empty searches and special characters.
- Price filtering and no-results behaviour.
- Category filtering.
- Combined search, category and price filtering.

Some scenarios were inconclusive or not run. Their execution results and evidence are documented in `docs/test-plan.md`.

## Known Defects

**DEF-001: Price filter intermittently displays products below the selected minimum.**

- **Related scenario:** PRICE-01.
- **Expected behaviour:** Only products within the selected price range should be displayed.
- **Actual behaviour:** During one failed run, a product priced at $14.15 appeared when the minimum price was set to $20.
- **Status:** Open – Pending investigation.
- **Severity:** Medium.
- **Priority:** High.

The behaviour was intermittent, with subsequent runs passing. PRICE-01 is therefore marked `test.fixme()` until the issue is investigated further.

The test suite currently reports this test as skipped, not as an active failing test.

## Project Structure

```text
qa-bootcamp-capstone-Viena/
├── docs/
│   ├── test-plan.md
│   └── defects.md
├── pages/
│   └── price-filter-page.ts
├── scripts/
│   └── check.ts
├── tests/
│   ├── smoke.spec.ts
│   ├── search.api.spec.ts
│   └── price-filter.spec.ts
├── .env.example
├── package.json
└── README.md
```

## Test Results

Latest local verification:

- Playwright: 2 passed, 1 skipped, 0 failed.
- API connectivity check: HTTP 200.
- Products retrieved: 50.
- Environment check: PASS.

See [`docs/test-plan.md`](docs/test-plan.md) for the complete scenarios, execution results, evidence and release criteria.

See [`docs/defects.md`](docs/defects.md) for the detailed defect report.
