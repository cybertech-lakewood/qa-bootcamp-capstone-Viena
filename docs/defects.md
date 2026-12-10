# Defect Reports

## DEF-001: Price filter displays products below the selected minimum

- **Where:** Toolshop homepage, Price Range filter.
- **Environment:** Chromium, Toolshop web application.
- **Scenario:** PRICE-01.
- **Steps to reproduce:**
  1. Open the Toolshop homepage.
  2. Set the minimum price to $20.
  3. Set the maximum price to $50.
  4. Inspect the displayed product prices.
- **Expected result:** Every displayed product should cost between $20 and $50.
- **Actual result:** Products below $20 remain visible. A product priced at $14.15 was displayed.
- **Evidence:** PRICE-01 failed in 3 consecutive Playwright runs. See the corresponding error-context files in `test-results`.
- **Severity:** High – incorrect price filtering can mislead shoppers making purchase decisions.
- **Status:** Reproducible; requires investigation.
