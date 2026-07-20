# Software Test Report

## Pool Website Safe Automation

---

## 1. Document Information

| Field | Details |
|---|---|
| Document Type | Software Test Report |
| Project Name | Pool Website Safe Automation |
| System Under Test | The Pool Public Website |
| Website URL | https://pool.org.il/ |
| Report Version | 2.0 |
| Report Date | 20 July 2026 |
| Tester | Ramiah Abu Dayeh |
| Testing Level | System Testing |
| Testing Type | UI Automation Testing |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Development Environment | Visual Studio Code |
| Operating System | Windows |
| Architecture | Page Object Model |
| Test Design | Data-Driven Testing |
| Execution Mode | Sequential |
| Workers | 1 |

---

## 2. Project Purpose

This is an independent learning and portfolio project.

The project was not requested by the company and is not an official company testing project.

It was created to:

- Practice Playwright automation.
- Apply the material learned during QA studies.
- Improve JavaScript automation skills.
- Practice Page Object Model.
- Practice Data-Driven Testing.
- Build a professional QA portfolio.
- Demonstrate safe and non-destructive testing.

---

## 3. Executive Summary

Safe UI automation tests were performed on selected public areas of the Pool website.

The automation validates:

- Homepage availability.
- Main navigation visibility.
- Header action buttons.
- Important internal navigation links.
- Waze and Google Maps links on the branches page.

The official Smoke Suite completed successfully:

```text
6 passed
0 failed
```

A separate test reproduced one known defect:

```text
Map navigation links found: 0
```

No unexpected automation failures remained.

---

## 4. Test Objectives

The objectives of the automation project were:

1. Verify that the homepage loads successfully.
2. Verify that the homepage returns a valid response.
3. Verify that important navigation items are visible.
4. Verify that important header buttons are visible.
5. Validate selected internal navigation links.
6. Confirm that navigation links remain inside the Pool domain.
7. Check for Waze or Google Maps links on the branches page.
8. Handle website Security Verification without bypassing it.
9. Run tests without modifying production data.

---

## 5. Test Scope

### 5.1 In Scope

The following areas were included:

- Homepage loading.
- Homepage response validation.
- Main navigation menu.
- Header action buttons.
- Frequently Asked Questions link.
- Branches and Service Centers link.
- Existing Policy Cancellation link.
- Branches page heading.
- Waze and Google Maps links.
- Security Verification detection.

### 5.2 Out of Scope

The following activities were excluded:

- Customer login.
- Form submission.
- Insurance purchasing.
- Insurance cancellation.
- Customer account testing.
- Production data creation.
- Production data modification.
- Production data deletion.
- Payments.
- File uploads.
- Load testing.
- Stress testing.
- Penetration testing.
- Security-control bypassing.

---

## 6. Safety Approach

The project was designed for safe testing of a public production website.

The following controls were used:

- Only public pages were tested.
- No customer credentials were used.
- No forms were submitted.
- No production records were created.
- No production records were modified.
- No production records were deleted.
- Parallel execution was disabled.
- One Playwright worker was used.
- Tests were separated into Smoke and Known Defect suites.
- The automation does not bypass Security Verification.

---

## 7. Automation Structure

### 7.1 Page Object Model

Page elements and reusable actions are stored inside page classes.

| Page Object | Responsibility |
|---|---|
| `HomePage.js` | Homepage URL, body, navigation links and header buttons |
| `BranchesPage.js` | Branches page URL, heading and map-navigation links |

### 7.2 Data-Driven Testing

Navigation data is stored in:

```text
data/navigationData.js
```

The data file contains:

- Navigation test names.
- Website link text.
- Homepage navigation items.

The test logic is separated from the test data to reduce duplicated code.

### 7.3 Security Verification Handling

The project checks the page title and visible page text for common Security Verification messages.

When Security Verification is detected, the affected test is skipped.

The project does not attempt to bypass the website security mechanism.

---

## 8. Test Environment

| Component | Configuration |
|---|---|
| Automation Framework | Playwright Test |
| Playwright Version | 1.61.1 |
| Programming Language | JavaScript |
| Module System | ES Modules |
| Browser | Chromium |
| IDE | Visual Studio Code |
| Platform | Windows |
| Workers | 1 |
| Parallel Execution | Disabled |
| Automatic Retries | Disabled |
| Console Reporter | Enabled |
| HTML Reporter | Enabled |
| JSON Reporter | Enabled |
| Screenshot | Only on failure |
| Trace | Retained on failure |
| Video | Disabled |

---

## 9. Test Inventory

### Homepage Tests

| Test Scenario | Expected Result |
|---|---|
| Homepage loads successfully | The homepage loads and displays visible content |
| Main navigation items are visible | All required navigation items are visible |
| Header action buttons are visible | The required header buttons are visible |

### Navigation Tests

| Test Scenario | Expected Result |
|---|---|
| Frequently Asked Questions link is available | The link is visible and has a valid internal URL |
| Branches and Service Centers link is available | The link is visible and has a valid internal URL |
| Existing Policy Cancellation link is available | The link is visible and has a valid internal URL |

### Branch Map Links Test

| Test Scenario | Expected Result |
|---|---|
| Branch page contains valid Waze or Google Maps links | At least one supported map-navigation link is available |

---

## 10. Test Validation

### Homepage Validation

The automation validates that:

- The homepage returns a response.
- The response is successful.
- The page body is visible.
- The browser remains on the Pool website.

### Navigation Validation

Each selected navigation link is checked to confirm that:

- The link is visible.
- The link contains an `href`.
- The `href` is not empty.
- The `href` is not only `#`.
- The destination contains `pool.org.il`.

### Map-Link Validation

The branches page is checked for links containing:

- `waze.com`
- `google.com/maps`
- `maps.google`
- `goo.gl/maps`

---

## 11. Execution Results

### 11.1 Smoke Suite

Execution command:

```bash
npm run test:smoke
```

Result:

| Metric | Result |
|---|---:|
| Total Tests | 6 |
| Passed | 6 |
| Failed | 0 |
| Skipped | 0 |
| Unexpected Failures | 0 |
| Execution Duration | 16.2 seconds |
| Final Status | Passed |

Console result:

```text
6 passed (16.2s)
```

### 11.2 Known Defect Test

Execution command:

```bash
npm run test:defect
```

Result:

| Metric | Result |
|---|---:|
| Total Tests | 1 |
| Known Defects Reproduced | 1 |
| Unexpected Failures | 0 |
| Execution Duration | 4.7 seconds |
| Final Status | Known Defect Reproduced |

Console result:

```text
Map navigation links found: 0
1 passed (4.7s)
```

Playwright reports the test as passed because the expected known defect was reproduced.

This does not mean that the website functionality passed.

---

## 12. Detailed Test Results

| Test Scenario | Result | Notes |
|---|---|---|
| Homepage loads successfully | Passed | Homepage response and page body were validated |
| Main navigation items are visible | Passed | All required items were visible |
| Header action buttons are visible | Passed | Both required buttons were visible |
| Frequently Asked Questions link is available | Passed | Valid internal link detected |
| Branches and Service Centers link is available | Passed | Valid internal link detected |
| Existing Policy Cancellation link is available | Passed | Valid internal link detected |
| Branch page contains valid Waze or Google Maps links | Known Defect | Zero supported map links were detected |

---

## 13. Known Defect Summary

### Missing Waze or Google Maps Navigation Links

| Field | Details |
|---|---|
| Defect ID | DEFECT-001 |
| Area | Branches and Service Centers |
| Defect Type | Functional / Usability |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Detection Method | Automated UI Test |
| Expected Result | At least one supported map link is available |
| Actual Result | Zero Waze or Google Maps links were detected |

Automation evidence:

```text
Map navigation links found: 0
```

More information is available in:

```text
reports/Known-Defects.md
```

---

## 14. Entry Criteria

Testing started after confirming that:

- The public website was accessible.
- Playwright was installed.
- Chromium was installed.
- The project configuration was valid.
- All test files were recognized by Playwright.
- Tests were limited to safe public functionality.
- No production-data modification was required.

---

## 15. Exit Criteria

Testing was considered complete when:

- All six Smoke Tests passed.
- No unexpected automation failures remained.
- The map-links defect was reproduced.
- The defect was documented.
- The HTML and JSON reporters were configured.
- The project documentation was updated.
- The project code contained no unnecessary fixed timeouts.
- Test data and page locators were stored in the appropriate locations.

All defined exit criteria were met.

---

## 16. Risks and Limitations

### Security Verification

The production website may activate Security Verification after repeated automated visits.

Possible effects:

- Tests may be skipped.
- Test execution may require a waiting period.
- Suites may need to be executed separately.

Mitigation:

- Use one worker.
- Disable parallel execution.
- Avoid repeated unnecessary runs.
- Run Smoke and Known Defect suites separately.
- Do not bypass website security.

### Production Environment

The automation depends on:

- Website availability.
- Network availability.
- Production response time.
- Current website content.
- Current page structure.

### Website Changes

Changes to website text, links or page structure may require updates to:

- Locators.
- Test data.
- Page Object Model methods.

---

## 17. Final Assessment

The project successfully validated the selected public areas of the Pool website.

Final results:

```text
Smoke Tests: 6 Passed
Known Defects Reproduced: 1
Unexpected Failures: 0
```

The project demonstrates:

- Safe production testing.
- Playwright automation.
- JavaScript usage.
- Page Object Model.
- Data-Driven Testing.
- Clear test reporting.
- Known-defect documentation.

The project is suitable for continued learning, instructor review and inclusion in a QA portfolio.

---

## 18. Recommendations

1. Add valid Waze or Google Maps links to branch locations.
2. Retest the branches page after the issue is fixed.
3. Continue using one worker when testing the production website.
4. Avoid unnecessary repeated executions.
5. Maintain test data outside the test files.
6. Keep page locators inside Page Object Model classes.
7. Use a staging environment for wider automation coverage when available.

---

## 19. Deliverables

The project includes:

- Playwright automation code.
- Page Object Model classes.
- Data-Driven Testing data.
- Homepage Smoke Tests.
- Navigation Tests.
- Branch map-links test.
- Security Verification handling.
- HTML reporting.
- JSON reporting.
- README documentation.
- Software Test Report.
- Known Defects Report.
- GitHub repository.

---

## 20. Approval

| Role | Name | Status |
|---|---|---|
| Tester | Ramiah Abu Dayeh | Completed |
| Instructor Review | Pending | Pending |
| Portfolio Review | Pending | Pending |

---

**Prepared by:** Ramiah Abu Dayeh  
**Date:** 20 July 2026