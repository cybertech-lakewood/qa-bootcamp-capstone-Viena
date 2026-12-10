# Toolshop Release 2.4 – Test Plan

## 1. Scope

Testing will cover the four features included in the Release 2.4 requirements:

1. Sorting: Check that products are displayed in the correct order when shoppers sort by name or price, in ascending and descending order.
2. Price filter: Check that shoppers only see products within the selected price range.
3. Search: Check that searching by product name displays the correct matching products.
4. Category filter: Check that shoppers can filter products by category and that the displayed products belong to the selected category.

**Testing priority:**

1. Sorting
2. Price filter
3. Search
4. Category filter


## 2. Exclusions

The following areas are excluded from the main testing activities because they are not part of the Release 2.4 requirements:

- Full shopping cart functionality: The release focuses on searching, filtering and sorting products, not the complete shopping cart process.
- User registration: Creating accounts and testing registration functionality are excluded because they are not part of the current release requirements.
- Full payment functionality: Payment processing is outside the scope of this release.

If testing reveals that any of these areas directly affect the features being tested, they may require further investigation.

## 3. Assumptions

1. Existing cart and payment functionality: I am assuming these features work as expected. I will not test whether payment handles new and existing shoppers correctly, collects all required information or maintains payment records.

2. Live website represents Release 2.4: I am assuming the live Toolshop website represents the version we are expected to test. My final release recommendation will depend on this assumption. If the live website differs from Release 2.4, the findings may not accurately represent the release.

3. Product catalogue changes: I am assuming the product catalogue may change during testing. I will use products currently available in the catalogue rather than depend on a fixed product count or hard-coded product IDs.

4. Unclear filtering behaviour: I need Product Owner clarification on whether shoppers can select multiple categories at the same time and what should happen when a selected price range has no matching products. Until clarified, I will record observed behaviour without treating an assumed outcome as a confirmed requirement.

5. Price filter boundaries: Until the Product Owner confirms otherwise, I will assume that the minimum and maximum prices are inclusive. A product priced exactly at either boundary should appear in the filtered results. This assumption will be reviewed after Product Owner clarification.

6. Search case sensitivity: I will investigate whether searches using uppercase and lowercase letters return the same results. The expected behaviour needs Product Owner confirmation before it is treated as a requirement.

## 4. Risks

| Priority | Feature | Risk | Likelihood | Impact | Consequence | Test idea |
|---|---|---|---|---|---|---|
| 1 - High | Sorting | Products appear in the opposite order to the shopper's selected sorting option. | High | High | Shoppers may struggle to find products in their preferred order. | Test all four sorting options and compare the displayed order. |
| 2 - High | Price filter | Products outside the selected price range are still displayed. | High | High | Shoppers may see products that do not match their budgets. | Apply different price ranges and verify product prices. |
| 3 - Medium | Search | Searching for general category names may return no products. The requirement currently describes searching by product name. | Medium | Medium | Shoppers may fail to find products when using broader search terms. | Search using product names and investigate category-related search terms. |
| 4 - Medium | Category filter | Unclear category and brand options may confuse shoppers. Multiple-category behaviour also needs clarification. | Medium | Medium | Shoppers may have difficulty narrowing down products. | Test individual categories and investigate multiple-category selection. |
| 5 - Medium | Website performance | Slow searching, filtering or sorting could make shoppers leave the website. This has not yet been measured. | Medium | High | Delayed results could negatively affect the shopping experience. | Observe response times during search, filtering and sorting. |
| 6 - Low | Search | Unrelated products may appear instead of the correct search results. | Low | High | Incorrect results may cause shoppers to select unsuitable products. | Compare displayed search results with the API response. |

The sorting and price-filter risks are prioritised because initial exploration showed unexpected behaviour. The remaining risks require further testing or clarification before they can be confirmed.

## 5. Scenarios

The scenarios below cover positive, negative and boundary conditions where applicable. Expected results are based on the release brief, API documentation or explicitly stated assumptions. Unclear behaviour is marked for Product Owner clarification.

| ID | Scenario | Steps | Expected result | Source of expected result | UI or API | Automate? |
|---|---|---|---|---|---|---|
| SORT-01 | Sort products by name A to Z. | Open the product page. Select Name A to Z. Check the displayed product names. | Products appear in alphabetical order from A to Z. | Release brief. | UI | Yes |
| SORT-02 | Sort products by name Z to A. | Open the product page. Select Name Z to A. Check the displayed product names. | Products appear in alphabetical order from Z to A. | Release brief. | UI | Yes |
| SORT-03 | Sort products by price low to high. | Open the product page. Select Price Low to High. Compare the displayed prices. | Products appear from the lowest price to the highest price. | Release brief. | UI | Yes |
| SORT-04 | Sort products by price high to low. | Open the product page. Select Price High to Low. Compare the displayed prices. | Products appear from the highest price to the lowest price. | Release brief. | UI | Yes |
| PRICE-01 | Filter products using a price range containing available products. | Select a price range. Check the prices of the displayed products. | Only products within the selected price range are displayed. | Release brief. | UI and API | Yes |
| PRICE-02 | Select a price range with no matching products. | Select a price range that contains no available products. Observe the results. | No products outside the selected range should appear. Exact empty-state messaging requires Product Owner clarification. | Release brief; clarification needed for messaging. | UI and API | Manual initially |
| PRICE-03 | Filter products where a product price matches the selected minimum price. | Identify a product and its price. Set the minimum filter value to exactly that price and set the maximum above it. Check whether the product appears. | The product priced exactly at the minimum boundary should be included, assuming the range is inclusive. | Assumption in Section 3; pending Product Owner confirmation. | UI and API | Manual initially |
| PRICE-04 | Filter products where a product price matches the selected maximum price. | Identify a product and its price. Set the maximum filter value to exactly that price and set the minimum below it. Check whether the product appears. | The product priced exactly at the maximum boundary should be included, assuming the range is inclusive. | Assumption in Section 3; pending Product Owner confirmation. | UI and API | Manual initially |
| SEARCH-01 | Search for an existing product by name. | Enter a product name such as Hammer in the search box. Check the results. | Products matching the search term are displayed. | Release brief and API documentation. | UI and API | Yes |
| SEARCH-02 | Search for a product name with no matching results. | Enter a product name that does not exist in the current catalogue. Check the results. | No unrelated products should be returned. Exact empty-state messaging requires Product Owner clarification. | Release brief; clarification needed for messaging. | UI and API | Manual initially |
| SEARCH-03 | Search using different letter cases. | Search for the same product using uppercase and lowercase letters. Compare the results. | Case-sensitivity behaviour requires Product Owner clarification. | Product Owner clarification needed. | UI | Manual initially |
| CAT-01 | Filter products using one category. | Select an available category. Check the displayed products. | Only products belonging to the selected category are displayed. | Release brief and API documentation. | UI and API | Yes |
| CAT-02 | Select more than one category. | Attempt to select two available categories, if supported. Observe the results. | Multiple-category behaviour requires Product Owner clarification. | Product Owner clarification needed. | UI | Manual initially |

Scenarios requiring Product Owner clarification will initially be explored manually. Their expected results and automation suitability will be reviewed after the clarification is received.

## 6. Test Data and Environment

### Test environment

- **Live Toolshop website:** https://practicesoftwaretesting.com
- **Toolshop API:** https://api.practicesoftwaretesting.com
- **API documentation:** https://api.practicesoftwaretesting.com/api/documentation

### Test data needed

The following test data will be used:

- Existing products with different names to test alphabetical sorting.
- Existing products with different prices to test price sorting.
- Products with prices inside and outside selected price ranges.
- Products priced exactly at the selected minimum and maximum boundaries.
- A price range with no matching products.
- Existing product names, such as Hammer, to test search.
- A search term that does not match any product.
- Products from available categories to test category filtering.
- More than one available category to investigate multiple-category filtering.

### API endpoints and parameters

The following API endpoints and parameters will support testing:

- `GET /products/search` with the `q` parameter for searching products.
- `GET /products` for retrieving products.
- `by_category` for category filtering.
- `between` for price-range filtering.
- `sort` for sorting by name or price in ascending or descending order.

API responses will be compared with the products displayed in the UI where applicable.

The product catalogue may change during testing. I will retrieve current product information from the website or API rather than rely on a fixed product count or hard-coded product IDs.

## 7. Release Criteria

The final release recommendation will be based on actual test results, identified risks and the impact of unresolved defects.

### Ship

I would recommend Ship when:

- Search, price filtering, category filtering and sorting meet their confirmed requirements.
- Important UI and API scenarios pass.
- No unresolved high-impact defects remain in the release features.
- Products displayed to shoppers are accurate and consistent with the API.
- The live website has been confirmed as a suitable representation of Release 2.4.

### Hold

I would recommend Hold when:

- Sorting or price filtering continues to produce incorrect results.
- Search or category filtering displays incorrect products.
- A serious defect prevents shoppers from finding products correctly.
- Important test scenarios fail and the problems remain unresolved.
- There is insufficient evidence to make a reliable release recommendation.

### Ship with known risks

I would recommend Ship with known risks when:

- The main release features work as expected.
- Some lower-priority issues remain unresolved.
- Remaining issues have been documented with their impact and supporting evidence.
- The Product Owner or relevant release decision-maker has reviewed and accepted the known risks.

The final recommendation will be based on actual test evidence rather than assumptions. Any unresolved Product Owner questions and the live-site-versus-release assumption will be clearly reported.
