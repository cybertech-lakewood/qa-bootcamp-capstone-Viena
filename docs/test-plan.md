# Toolshop Release 2.4 – Test Plan

## 1. Scope

This test plan covers the four features included in the Toolshop Release 2.4 requirements:

1. **Sorting:** Verify that products can be sorted by name and price in ascending and descending order.
2. **Price filtering:** Verify that shoppers see products within their selected price range.
3. **Product search:** Verify that searching by product name returns relevant products and handles different search inputs correctly.
4. **Category filtering:** Verify that shoppers can narrow products by category.

The testing focuses on whether shoppers can find products accurately and efficiently.

## 2. Exclusions

The following areas are excluded because they are not part of the Release 2.4 requirements:

- **Full shopping cart functionality:** The release focuses on search, filtering and sorting, not the complete purchasing process.
- **User registration:** Account creation and registration are outside the release scope.
- **Full payment functionality:** Payment processing is not part of the features being tested.

These areas may be investigated if they directly affect the features within scope.

## 3. Assumptions

1. **Existing cart and payment functionality:** I assume these features work as expected. They are not part of this release's testing scope.
2. **Live website represents Release 2.4:** I assume the live Toolshop website represents the release being evaluated. The final recommendation depends on this assumption.
3. **Changing product catalogue:** The catalogue may change during testing. I will use currently available products rather than rely on fixed product counts or hard-coded product IDs.
4. **Multiple-category selection:** The Product Owner has not specified whether shoppers should be able to select multiple categories. CAT-02 will therefore remain untested until the expected behaviour is clarified.
5. **No-results behaviour:** I will record the observed behaviour when no products match a search or filter. I will not treat an unspecified message or interaction as a confirmed requirement.
6. **Performance target:** The approximate two-second response target will be used for the performance check, as specified in the testing exercise.

## 4. Risks

| Priority | Feature | Risk | Likelihood | Impact |
|---|---|---|---|---|
| 1 – High | Sorting | Products may appear in the wrong order after a sorting option is selected. | High | High |
| 2 – High | Price filter | Products outside the selected price range may still appear. | High | High |
| 3 – Medium | Search | Search results may not accurately match the entered product name. | Medium | High |
| 4 – Medium | Category filter | Category selection may not correctly narrow the displayed products. | Medium | Medium |
| 5 – Medium | Performance | Slow search, filtering or sorting may affect the shopping experience. | Medium | High |
| 6 – Low | Search | Different search inputs, including spaces or special characters, may not be handled correctly. | Low | Medium |

Sorting and price filtering received the highest priority because initial exploration identified unexpected behaviour in these areas. The remaining risks are assessed through the scenarios below.

## 5. Scenarios

The expected results below are based on the Release 2.4 brief and API documentation where applicable. Where the Product Owner has not defined the expected behaviour, this is stated explicitly.

| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Automate? | Execution result / evidence |
|---|---|---|---|---|---|---|---|
| SORT-01 | Sort products by name A to Z. | 1. Open the Toolshop homepage. 2. Locate the sorting dropdown. 3. Select **Name A to Z**. 4. Inspect the displayed product names. | Products appear in alphabetical order from A to Z. | Release 2.4 brief. | UI and API | Yes | **Pass.** Evidence: `test-results/SORT-01-name-ascending-pass.png` |
| SORT-02 | Sort products by name Z to A. | 1. Open the homepage. 2. Open the sorting dropdown. 3. Select **Name Z to A**. 4. Inspect the displayed product names. | Products appear in reverse alphabetical order from Z to A. | Release 2.4 brief. | UI and API | Yes | **Pass.** Evidence: `test-results/SORT-02-name-descending-pass.png` |
| SORT-03 | Sort products by price low to high. | 1. Open the homepage. 2. Open the sorting dropdown. 3. Select **Price Low to High**. 4. Inspect the displayed prices. | Products appear from the lowest price to the highest price. | Release 2.4 brief. | UI and API | Yes | **Pass.** Evidence: `test-results/SORT-03-price-low-to-high-pass.png` |
| SORT-04 | Sort products by price high to low. | 1. Open the homepage. 2. Open the sorting dropdown. 3. Select **Price High to Low**. 4. Inspect the displayed prices. | Products appear from the highest price to the lowest price. | Release 2.4 brief. | UI and API | Yes | **Pass.** Evidence: `test-results/SORT-04-price-high-to-low-pass.png` |
| SORT-05 | Verify sorting across product pages. | 1. Open the homepage. 2. Select **Name A to Z**. 3. Inspect the last product on page 1. 4. Navigate to page 2. 5. Inspect the first product on page 2. 6. Repeat the check to confirm the order. | Products maintain alphabetical order across page boundaries. | Release 2.4 brief; alphabetical sorting requirement. | UI | Manual | **Pass.** Repeated checks showed the expected order across pages. Evidence: `test-results/SORT-05-sorting-across-pages-pass.png` |
| PRICE-01 | Filter products within a selected price range. | 1. Open the homepage. 2. Locate the Price Range filter. 3. Set the minimum to $20. 4. Set the maximum to $50. 5. Inspect the prices of the displayed products. | Every displayed product should cost between $20 and $50, inclusive. | Release 2.4 brief; Product Owner clarification that boundaries are inclusive. | UI and API | Yes | **Intermittent; investigation required.** A failed run displayed a product priced at $14.15 below the selected minimum. Subsequent runs passed. Automated test is marked `test.fixme()`. See DEF-001 and `test-results/DEF-001.png`. |
| PRICE-02 | Select a price range with no matching products. | 1. Open the homepage. 2. Locate the Price Range filter. 3. Set the minimum and maximum sliders to $200. 4. Observe the product results and any message displayed. | The page should clearly communicate that no matching products are available. | Release 2.4 brief; expected no-match outcome. | UI | Manual | **Pass.** The page displayed no products and the message "There are no products found." Evidence: `test-results/PRICE-02-no-products-found-pass.png` |
| PRICE-03 | Verify the minimum price boundary. | 1. Open the homepage. 2. Identify a product priced exactly $20. 3. Set the minimum price to $20. 4. Inspect whether that product remains in the results. | A product priced exactly $20 should be included in the selected range. | Product Owner clarification that price boundaries are inclusive. | UI and API | Manual | **Not Run.** No product priced exactly $20 was available during testing. |
| PRICE-04 | Verify the maximum price boundary. | 1. Open the homepage. 2. Identify a product priced exactly $50. 3. Set the maximum price to $50. 4. Inspect whether that product remains in the results. | A product priced exactly $50 should be included in the selected range. | Product Owner clarification that price boundaries are inclusive. | UI and API | Manual | **Not Run.** No product priced exactly $50 was available. The highest observed price was $45.23. |
| SEARCH-01 | Search for an existing product by name. | 1. Open the homepage. 2. Enter `pliers` in the search field. 3. Click Search. 4. Inspect the returned product names. | Matching products should be displayed, and their names should contain the search term. | Release 2.4 brief and API documentation. | UI and API | Yes | **API Pass.** The API search test returned matching product names. The UI displayed four products for `pliers` during manual testing. |
| SEARCH-02 | Search for a product name with no matching results. | 1. Open the homepage. 2. Enter `ViennaXYZ987` in the search field. 3. Click Search. 4. Inspect the results and no-results message. | The page should clearly communicate that no matching products were found. | Release 2.4 brief; expected outcome for a search with no matches. | UI | Yes | **Pass.** The page displayed zero products and "There are no products found." Evidence: `test-results/SEARCH-02-no-results-pass.png` |
| SEARCH-03 | Search using different letter cases. | 1. Open the homepage. 2. Search for `hammer` and record the product names. 3. Clear the search. 4. Search for `HAMMER`. 5. Compare the complete product lists. | Both searches should return the same matching products if search is case-insensitive. | Search requirement; case-sensitivity behaviour not explicitly specified in the brief. | UI | Manual | **Inconclusive.** Both searches displayed six products, but the complete product lists were not confirmed to be identical. |
| SEARCH-04 | Search using part of a product name. | 1. Open the homepage. 2. Enter `claw` in the search field. 3. Click Search. 4. Inspect the returned product names. | Products containing the search term in their names should be returned. | Release 2.4 brief; product-name search requirement. | UI | Manual | **Pass.** The results included Claw Hammer, Claw Hammer with Fiberglass Handle and Claw Hammer with Shock Reduction Grip. Evidence: `test-results/SEARCH-04-partial-name-search-pass.png` |
| SEARCH-05 | Search with leading and trailing spaces. | 1. Open the homepage. 2. Search for `hammer` and record the results. 3. Clear the search. 4. Enter ` hammer ` with a space before and after the word. 5. Click Search. 6. Compare the results. | Leading and trailing spaces should not change the matching products. | Search requirement; input-handling assumption. | UI | Manual | **Pass.** Both searches returned the same matching products. Evidence: `test-results/SEARCH-05-leading-trailing-spaces-pass.png` |
| SEARCH-06 | Submit an empty search. | 1. Open the homepage. 2. Clear the search field completely. 3. Click Search. 4. Inspect the displayed catalogue. | The full product catalogue should be displayed when no search term is entered. | Search requirement; empty-search behaviour assumption. | UI | Manual | **Pass.** The full product catalogue appeared with an empty search field. Evidence: `test-results/SEARCH-06-empty-search-pass.png` |
| SEARCH-07 | Search using special characters. | 1. Open the homepage. 2. Enter `@#$%^` in the search field. 3. Click Search. 4. Inspect the results and check that the page remains functional. | The application should handle the input without crashing or displaying an application error. | General input-handling and application-stability expectation. | UI | Manual | **Pass.** The page displayed zero products and "There are no products found" without an application error. Evidence: `test-results/SEARCH-07-special-characters-pass.png` |
| CAT-01 | Filter products using one category. | 1. Open the homepage. 2. Refresh the page to start with a clean state. 3. Locate the category filter. 4. Select **Hand Tools**. 5. Inspect the displayed products. 6. Check that the results belong to the selected category. | Only products belonging to the selected category should be displayed. | Release 2.4 brief and API documentation. | UI and API | Yes | **Pass after refresh.** The category filter displayed products after the page was refreshed and the category was selected. |
| CAT-02 | Select more than one category. | 1. Open the homepage. 2. Locate the category filter. 3. Attempt to select more than one category, if the interface allows it. 4. Observe the resulting products. | Expected behaviour has not been specified by the Product Owner. | Product Owner clarification required. | UI | Manual | **Not Run.** Multiple-category selection behaviour has not been specified. No defect is raised. |
| FILTER-01 | Combine search, category and price filters. | 1. Refresh the homepage to start with a clean state. 2. Search for `pliers` and record the results. 3. Select **Hand Tools** without changing the search. 4. Set the price range to $20–$50. 5. Observe the results. 6. Clear the search using the X button and observe how the filters and results change. | The selected filters should work together to display products matching the search, category and price range. | Release 2.4 brief; combined-filter behaviour inferred from the individual filtering requirements. | UI | Manual initially | **Inconclusive.** Searching for `pliers` returned four products. Selecting Hand Tools kept four results. Applying $20–$50 returned zero products. Clicking the search X cleared the search and reset the price range to $1–$100, broadening the results to include other products. Further investigation is required. |
| PERF-01 | Check response time for search, filtering and sorting. | 1. Open the homepage. 2. Search for a product and record the approximate response time. 3. Apply a category or price filter and record the response time. 4. Select a sorting option and record the response time. 5. Compare the observations with the approximate two-second target. | Search, filtering and sorting should respond within approximately two seconds under normal conditions. | Performance target provided in the testing exercise. | UI | Manual | **Not Run.** Deferred; performance timings have not been measured. |

### Automation approach

The implemented automated suite contains the following checks:

- **Smoke test:** Verifies that the Toolshop homepage loads successfully.
- **SEARCH-01:** Uses the product search API to verify that returned product names match the search term.
- **PRICE-01:** Uses Playwright UI automation to verify that displayed products fall within the selected price range. This test is currently disabled using `test.fixme()` because the price filter behaved inconsistently during testing.

The other scenarios were assessed manually where indicated in the execution results. Scenarios marked Not Run or Inconclusive have not been treated as passing. Their limitations and outstanding questions are documented in the scenario table.

UI and API automation are not claimed for scenarios where no corresponding automated test has been implemented.
## 6. Test Data and Environment

### Test environment

- **Website:** https://practicesoftwaretesting.com
- **API:** https://api.practicesoftwaretesting.com
- **API documentation:** https://api.practicesoftwaretesting.com/api/documentation
- **Automation framework:** Playwright with TypeScript.
- **Browser:** Chromium.
- **Test execution:** Local Playwright runs and GitHub Actions.

### Test data

The following data is used or required:

- Existing product names, including `hammer`, `pliers` and `claw`.
- A search term with no matching product, such as `ViennaXYZ987`.
- A search term containing special characters, such as `@#$%^`.
- Products with different names for alphabetical sorting.
- Products with different prices for price sorting.
- Products within and outside selected price ranges.
- A price range with no matching products.
- Products belonging to the Hand Tools category.
- Products priced exactly $20 and $50 for boundary testing, if they become available.
- Multiple categories for investigating multiple-category selection, once the expected behaviour is clarified.

The product catalogue may change. Current product information should be retrieved from the website or API rather than relying on fixed product counts or product IDs.

### API references

The following API resources support testing:

- `GET /products/search` with the `q` parameter for searching products.
- `GET /products` for retrieving products.
- `by_category` for category filtering.
- `between` for price-range filtering.
- `sort` for sorting by product name or price.

## 7. Release Criteria

The release recommendation will depend on the results of the tests, the impact of unresolved defects and whether the live website accurately represents Release 2.4.

### Ship

I would recommend Ship when:

- Search, category filtering, price filtering and sorting meet their confirmed requirements.
- Important UI and API scenarios pass.
- No unresolved high-impact defects remain in the release features.
- The products displayed to shoppers are accurate and consistent with the selected filters and sorting options.
- The live website has been confirmed as a suitable representation of Release 2.4.

### Hold

I would recommend Hold when:

- Sorting consistently displays products in the wrong order.
- Price filtering displays products outside the selected range.
- Search or category filtering consistently returns incorrect products.
- A serious defect prevents shoppers from finding products correctly.
- Important scenarios fail and the issues have not been resolved.
- There is insufficient evidence to make a reliable release recommendation.

### Ship with known risks

I would recommend Ship with known risks when:

- The main release features meet their confirmed requirements.
- Some lower-priority issues or intermittent behaviours remain unresolved.
- Each known issue has been documented with reproduction steps, impact and evidence.
- The Product Owner or release decision-maker has reviewed and accepted the remaining risks.

The final release recommendation will be based on the actual test results and supporting evidence, not assumptions.

## Final Local Verification – 11 December 2026

- `npm test`: 2 passed, 1 skipped, 0 failed.
- PRICE-01 was skipped because it is marked `test.fixme()` pending investigation of DEF-001.
- `npm run check`: PASS.
- API HTTP status: 200.
- Products retrieved: 50.
- `.env` created from `.env.example` and confirmed ignored by Git.

The automated suite completed without unexpected failures.