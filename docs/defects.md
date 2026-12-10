# Defect Reports

## DEF-001: Price filter intermittently displays products below the selected minimum

- **Where:** Toolshop homepage, Price Range filter.
- **Environment:** Chromium, Toolshop web application.
- **Date:** 10 December 2026.
- **Severity:** Medium.
- **Priority:** High.
- **Related scenario:** PRICE-01.

### Description

The price filter intermittently displays products priced below the selected minimum price.

### Steps to Reproduce

1. Open the Toolshop homepage: https://practicesoftwaretesting.com.
2. Locate the **Price Range** filter.
3. Set the minimum price to **$20**.
4. Set the maximum price to **$50**.
5. Apply the filter.
6. Inspect the displayed product prices.

### Expected Result

Only products priced between **$20 and $50**, inclusive, should be displayed.

**Source of expected result:** Product Owner requirement for the price filter.

### Actual Result

During one test run, a product priced at **$14.15** remained visible even though the selected minimum price was $20.

Subsequent runs passed with products appearing within the selected range. The issue is therefore intermittent and was not consistently reproducible.

### Evidence

- `DEF-001.png` – Screenshot showing the product priced below the selected minimum.
- Playwright error-context files from the failed test run.

### Status

**Open – Pending investigation.**

### Notes

The automated test is marked with `test.fixme()` pending further investigation. The inconsistent results should be investigated before confirming whether the issue is caused by the application or the test environment.
