@'
# AI Usage Log

AI tools were used as supporting assistance during the Toolshop Release 2.4 QA capstone.

## Areas where AI assistance was used

- Reviewed test scenarios and helped identify gaps in test coverage.
- Helped explain Playwright, TypeScript, API testing, and test execution errors.
- Assisted with reviewing and improving the test plan and defect documentation.
- Helped structure the evidence-based release recommendation.
- Assisted with preparing the final README and handover materials.

## review and verification

I reviewed the suggested changes and made the final decisions about what to include in the project. I ran the tests locally, checked the API responses, reviewed the observed price-filtering behaviour, and verified the final test results.

The price-filtering issue remains documented as an open defect. PRICE-01 is marked as fixme and is skipped rather than reported as passing.

AI assistance supported my work but did not replace my testing, investigation, or release decision.
'@ | Set-Content -Path .\docs\ai-log.md -Encoding utf8