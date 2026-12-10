# Defect Reports

## DEF-001: Price filter intermittently displays products below the selected minimum

- **Where:** Toolshop homepage, Price Range filter.
- **Environment:** Chromium, Toolshop web application, 10 December 2026. URL: https://practicesoftwaretesting.com
- **Scenario:** PRICE-01.
- **Steps to reproduce:**
  1. Open the Toolshop homepage.
  2. Set the minimum price to $20.
  3. Set the maximum price to $50.
  4. Inspect the displayed product prices.
- **Expected result:** Every displayed product should cost between $20 and $50, inclusive. Source: Product Owner confirmation that price-range boundaries are inclusive.
- **Actual result:** During a failed run, a product priced at $14.15 remained visible despite the $20 minimum. Subsequent runs passed, so the behaviour was intermittent.
- **Evidence:** test-results/DEF-OO1.png PRICE-01 Playwright failure and corresponding error-context files in `test-results`. Subsequent test runs also passed.
- **Severity:** High – incorrect price filtering can mislead shoppers making purchase decisions.
- **Status:** Intermittent; root cause requires further investigation.
