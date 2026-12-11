# Toolshop Release 2.4 - Release Recommendation

## Recommendation: HOLD

I recommend holding Toolshop Release 2.4 because price filtering has not been reliably verified, DEF-001 remains open, and the combined-filter behaviour is inconclusive. Although several sorting, search and category scenarios passed, the available evidence is not sufficient to confirm that all important release features work reliably.

## 1. Evidence supporting the recommendation

### Positive findings

- **Sorting:** SORT-01 to SORT-05 were recorded as passing. The manual pagination check also showed the expected alphabetical order across product pages. See the [test plan](test-plan.md).
- **Search:** SEARCH-01, SEARCH-02 and SEARCH-04 to SEARCH-07 passed. The automated API test verifies HTTP 200, a non-empty result set and product names containing the search term. See [SEARCH-01 automated test](../tests/search.api.spec.ts) and the [test plan](test-plan.md).
- **Category filtering:** CAT-01 passed after refreshing the page and selecting Hand Tools. See the [test plan](test-plan.md).
- **Local automated execution:** The recorded final local run reported 2 passed, 1 skipped and 0 failed. The skipped test was PRICE-01. See the [test plan](test-plan.md).
- **API connectivity:** The recorded API check passed with HTTP 200 and returned 50 products. See the [test plan](test-plan.md).
- **Continuous integration:** The latest GitHub Actions Playwright workflow, run #9 on `main`, completed successfully and produced a Playwright HTML report. See [GitHub Actions](https://github.com/cybertech-lakewood/qa-bootcamp-capstone-Viena/actions).

### Findings that prevent release

- **PRICE-01 – Intermittent price-filter behaviour:** One failed run displayed a product priced at $14.15 when the minimum price was set to $20. Later runs passed, but the inconsistent behaviour has not been explained or resolved. The automated test is currently disabled using `test.fixme()`. See [DEF-001](defects.md) and the [PRICE-01 automated test](../tests/price-filter.spec.ts).
- **FILTER-01 – Combined filtering:** The scenario was inconclusive. Searching for `pliers` returned four products, selecting Hand Tools retained four results, and applying the $20–$50 price range returned zero. Clearing the search also reset the price range to $1–$100. Further investigation is required. See the [FILTER-01 results in the test plan](test-plan.md).
- **SEARCH-03 – Case sensitivity:** Both `hammer` and `HAMMER` returned six products, but the complete result lists were not compared. The result is therefore inconclusive. See the [test plan](test-plan.md).
- **Outstanding scenarios:** PRICE-03 and PRICE-04 were not run because products priced exactly $20 and $50 were unavailable. CAT-02 was not run because multiple-category behaviour has not been specified. PERF-01 was deferred, so response times have not been measured. See the [test plan](test-plan.md).

## 2. Comparison with the release criteria

### Ship - Not met

The Ship criteria require the main release features to meet their confirmed requirements, important scenarios to pass and no unresolved high-impact defects to remain. Price filtering has not been reliably verified, and combined filtering remains inconclusive. The available evidence does not support a Ship recommendation.

### Hold - Met

The Hold criteria include price filtering displaying products outside the selected range and insufficient evidence to make a reliable release decision. DEF-001 remains open, and FILTER-01 is inconclusive. Holding the release while these behaviours are investigated is the most appropriate decision.

### Ship with known risks - Not met at this stage

This option requires the main release features to meet their confirmed requirements, with remaining issues documented and accepted by the Product Owner or release decision-maker. Since price filtering and combined filtering have not been reliably verified, these conditions have not yet been demonstrated.

The criteria used for this assessment are documented in the [test plan release criteria](test-plan.md#7-release-criteria).

## 3. Biggest remaining business risk

The biggest remaining risk is DEF-001: shoppers may see products outside their selected price range.

During one test run, a product priced at $14.15 appeared even though the minimum price was set to $20. This could cause shoppers to see products that do not match their selected budget.

The issue is intermittent, and subsequent passing runs do not prove that it has been resolved. The automated PRICE-01 test is currently skipped using `test.fixme()`, so the current automated execution does not verify this behaviour.

Evidence: [DEF-001 defect report](defects.md) and [PRICE-01 automated test](../tests/price-filter.spec.ts).

## 4. What would change my recommendation?

I would reconsider the HOLD recommendation when the following evidence is available:

1. **Investigate and resolve DEF-001.** Confirm why a product below the selected minimum price appeared and demonstrate that the price filter consistently returns products within the selected range.
2. **Re-enable and repeat PRICE-01.** Remove `test.fixme()` only after the issue has been investigated. Run the test repeatedly and verify that all displayed prices fall between the selected minimum and maximum, inclusive.
3. **Investigate and retest FILTER-01.** Confirm that search, category and price filters work together as expected. Verify whether clearing one filter should preserve the other selected filters.
4. **Complete outstanding checks where possible.** Obtain suitable products for the $20 and $50 boundary tests, clarify the expected multiple-category behaviour with the Product Owner, complete the SEARCH-03 comparison and measure performance against the approximate two-second target.
5. **Review the release evidence.** Reassess the test results, unresolved issues and remaining business risks with the Product Owner or release decision-maker.

If the main release features are subsequently verified and any remaining risks are formally reviewed and accepted, I would reconsider a Ship or Ship with known risks recommendation.

## 5. Current test and CI status

| Check | Recorded result |
|---|---|
| Local automated tests | 2 passed, 1 skipped, 0 failed |
| PRICE-01 | Skipped using `test.fixme()` pending investigation |
| API connectivity check | Passed |
| API HTTP status | 200 |
| Products retrieved | 50 |
| DEF-001 | Open – Pending investigation |
| FILTER-01 | Inconclusive |
| SEARCH-03 | Inconclusive |
| GitHub Actions Playwright run #9 | Successful |
| Final recommendation | **HOLD** |

The [GitHub Actions workflow](https://github.com/cybertech-lakewood/qa-bootcamp-capstone-Viena/actions) provides evidence that the CI workflow completed successfully. This does not mean every scenario passed: PRICE-01 remains disabled, and several manual scenarios remain inconclusive or untested.

## Final decision

**HOLD Toolshop Release 2.4 pending investigation of DEF-001 and FILTER-01.**

The successful sorting, search and category checks are positive, but they do not outweigh the unresolved price-filter behaviour and remaining evidence gaps. The release should be reassessed after the affected scenarios have been investigated and retested.

