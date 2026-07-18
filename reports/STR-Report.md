# Software Test Report (STR)

## Pool Website Safe Automation Testing

---

## 1. Document Information

| Field | Details |
|---|---|
| Document Type | Software Test Report |
| Project Name | Pool Website Safe Automation |
| System Under Test | The Pool Public Website |
| Website URL | https://pool.org.il/ |
| Report Version | 1.0 |
| Execution Date | 18 July 2026 |
| Tester | Ramiah Abu Dayeh |
| Testing Level | System Testing |
| Testing Type | UI Automation Testing |
| Testing Approach | Black Box Testing |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Development Environment | Visual Studio Code |
| Operating System | Windows |
| Architecture | Page Object Model |
| Test Design Technique | Data-Driven Testing |
| Execution Mode | Sequential |
| Workers | 1 |

---

## 2. Executive Summary

This report presents the results of a safe and non-destructive UI automation testing project performed on the public Pool website.

The automation was designed to validate essential homepage components, internal navigation links, and branch map-navigation functionality without modifying production data.

The project uses Playwright with JavaScript and follows professional automation practices, including:

- Page Object Model architecture
- Data-Driven Testing
- Sequential execution
- One-worker execution
- HTML reporting
- Screenshot capture on failure
- Trace retention on failure
- Security Verification detection
- Expected-failure handling for known defects

The official Smoke Suite completed successfully with six passed tests and no unexpected failures.

A separate Known Defect Suite confirmed that the branches page does not provide valid Waze or Google Maps navigation links.

---

## 3. Test Objectives

The main objectives were:

1. Verify that the homepage loads successfully.
2. Verify that essential navigation elements are visible.
3. Verify that important header action buttons are visible.
4. Validate that internal navigation links contain valid URLs.
5. Confirm that internal links remain within the `pool.org.il` domain.
6. Detect missing Waze or Google Maps links on the branches page.
7. Prevent Security Verification pages from being reported as functional defects.
8. Execute all tests safely without modifying production information.

---

## 4. Test Scope

### 4.1 In Scope

The following areas were included:

- Homepage availability
- Homepage response validation
- Main navigation menu
- Header action buttons
- Frequently Asked Questions link
- Branches and Service Centers link
- Existing Policy Cancellation link
- Branch map-navigation links
- Security Verification detection
- Known defect validation

### 4.2 Out of Scope

The following activities were intentionally excluded:

- Form submission
- Insurance policy purchasing
- Insurance policy cancellation
- Customer login
- Customer account testing
- Production data creation
- Production data modification
- Production data deletion
- File uploads
- Payment processing
- Load testing
- Stress testing
- Security penetration testing
- Security-control bypassing

---

## 5. Safety Controls

The following controls were applied to minimize impact on the production website:

- Only public website pages were tested.
- No customer credentials were used.
- No forms were submitted.
- No records were created, modified, or deleted.
- Tests were executed with one worker.
- Navigation tests were executed sequentially.
- Repeated page openings were reduced through Page Object Model reuse.
- Security Verification pages were classified as Blocked or Skipped.
- The automation did not attempt to bypass website security mechanisms.

---

## 6. Automation Architecture

### 6.1 Page Object Model

Reusable page locators and page actions were separated from the test files.

| Page Object | Responsibility |
|---|---|
| `HomePage.js` | Homepage navigation, header buttons, and internal links |
| `BranchesPage.js` | Branches page heading and map-navigation links |

### 6.2 Data-Driven Testing

Navigation test data is stored in:

`data/navigationData.js`

The following test cases are generated from structured test data:

- TC_04
- TC_05
- TC_06

This design reduces code duplication and improves maintainability.

### 6.3 Security Verification Utility

The utility:

`utils/security-verification.js`

detects common security-verification indicators.

When website protection blocks automation, the affected test is classified as:

`Blocked / Skipped`

This prevents false functional failures.

---

## 7. Test Environment

| Component | Configuration |
|---|---|
| Automation Framework | Playwright Test |
| Playwright Version | 1.61.1 |
| Programming Language | JavaScript |
| Module System | ES Modules |
| Browser | Playwright-managed Chromium |
| IDE | Visual Studio Code |
| Platform | Windows |
| Test Workers | 1 |
| Parallel Execution | Disabled |
| Reporter | List and HTML |
| Screenshot | Only on failure |
| Trace | Retained on failure |
| Video | Disabled |

---

## 8. Test Case Inventory

| Test ID | Test Scenario | Suite | Expected Result |
|---|---|---|---|
| TC_01 | Homepage loads successfully | Smoke | Homepage returns a successful response and is visible |
| TC_02 | Main navigation items are visible | Smoke | Required navigation items are displayed |
| TC_03 | Header action buttons are visible | Smoke | Required header buttons are displayed |
| TC_04 | Frequently Asked Questions link is available | Navigation | Link is visible and contains a valid internal URL |
| TC_05 | Branches and Service Centers link is available | Navigation | Link is visible and contains a valid internal URL |
| TC_06 | Existing Policy Cancellation link is available | Navigation | Link is visible and contains a valid internal URL |
| TC_07 | Branch page contains valid Waze or Google Maps links | Known Defect | At least one valid map-navigation link is available |

---

## 9. Execution Results

### 9.1 Official Smoke Suite

Command:

`npm run test:smoke`

Result:

| Metric | Result |
|---|---:|
| Total Smoke Tests | 6 |
| Passed | 6 |
| Failed | 0 |
| Skipped | 0 |
| Unexpected Failures | 0 |
| Execution Duration | 8.8 seconds |
| Status | Passed |

### 9.2 Known Defect Suite

Command:

`npm run test:defect`

Result:

| Metric | Result |
|---|---:|
| Total Known Defect Tests | 1 |
| Known Defects Detected | 1 |
| Unexpected Failures | 0 |
| Execution Duration | 4.5 seconds |
| Status | Expected Failure Detected |

### 9.3 Combined Execution Observation

During a combined execution of all seven tests, the production website activated Security Verification after repeated automated visits.

Observed result:

| Metric | Result |
|---|---:|
| Passed | 3 |
| Blocked / Skipped | 4 |
| Unexpected Failures | 0 |

This combined result was not used as the official functional result because the skipped tests were blocked by the website security mechanism rather than failing functionally.

The Smoke Suite and Known Defect Suite were therefore executed separately.

---

## 10. Detailed Test Results

| Test ID | Test Scenario | Final Status | Notes |
|---|---|---|---|
| TC_01 | Homepage loads successfully | Passed | Homepage response and page body validated |
| TC_02 | Main navigation items are visible | Passed | All required navigation items were visible |
| TC_03 | Header action buttons are visible | Passed | Both required header actions were visible |
| TC_04 | Frequently Asked Questions link is available | Passed | Valid internal URL detected |
| TC_05 | Branches and Service Centers link is available | Passed | Valid internal URL detected |
| TC_06 | Existing Policy Cancellation link is available | Passed | Valid internal URL detected |
| TC_07 | Branch page contains valid Waze or Google Maps links | Known Defect | Zero valid Waze or Google Maps links detected |

---

## 11. Known Defect Summary

### DEFECT-001: Missing Map-Navigation Links

| Field | Details |
|---|---|
| Test ID | TC_07 |
| Area | Branches and Service Centers |
| Severity | Medium |
| Priority | Medium |
| Status | Open / Known Defect |
| Detection Method | Automated UI Test |
| Actual Result | Zero Waze or Google Maps links were found |
| Expected Result | Branch addresses should provide a valid navigation link |

Automation evidence:

`Map navigation links found: 0`

The test is marked as an expected failure so the defect remains visible without being classified as an unexpected framework failure.

---

## 12. Entry Criteria

Testing started after confirming that:

- The public website was accessible.
- Playwright was installed successfully.
- Chromium was installed successfully.
- The automation project was configured.
- The test files were recognized by Playwright.
- The tests were limited to safe public functionality.
- No production data modification was required.

---

## 13. Exit Criteria

The execution was considered complete when:

- All six Smoke Tests passed.
- No unexpected automation failures remained.
- The known defect was reproduced and documented.
- Security Verification was handled as Blocked or Skipped.
- HTML reports were generated.
- Screenshots and traces were configured for failures.
- The project documentation was completed.

All defined exit criteria were met.

---

## 14. Risks and Limitations

### Production Security Verification

The production website may activate Security Verification after repeated automated requests.

Impact:

- Some test cases may be temporarily blocked.
- Combined execution may produce skipped results.
- Individual suites may need to be executed separately.

Mitigation:

- Use one worker.
- Disable parallel execution.
- Run suites separately.
- Avoid repeated unnecessary executions.
- Never bypass the website security mechanism.

### Production Environment Dependency

The tests depend on the availability and response time of the public production website.

Temporary network or server issues may affect execution results.

### Dynamic Website Content

Future changes to page text, structure, or URLs may require locator or test-data updates.

---

## 15. Final Assessment

The automation project successfully validated the selected public website functionality.

The official Smoke Suite result was:

`6 Passed, 0 Failed`

The Known Defect Suite successfully reproduced one known functional issue:

`Missing Waze or Google Maps navigation links`

No unexpected automation failures remained.

The project is technically structured, maintainable, non-destructive, and suitable for instructor review and professional portfolio presentation.

---

## 16. Recommendations

1. Add valid Waze or Google Maps links to branch addresses.
2. Provide a dedicated Test or Staging environment for expanded automation.
3. Use stable test identifiers for important website elements.
4. Keep production automation limited to safe and read-only scenarios.
5. Continue separating Smoke Tests from Known Defect Tests.
6. Execute automation at controlled intervals to avoid Security Verification.
7. Re-run TC_07 after the map-navigation defect is fixed.

---

## 17. Deliverables

The project includes:

- Playwright automation source code
- Page Object Model classes
- Data-Driven Testing data
- Security Verification utility
- Smoke Test Suite
- Known Defect Suite
- HTML test report
- Failure screenshots
- Failure traces
- README documentation
- Software Test Report
- Known Defects report

---

## 18. Approval

| Role | Name | Status |
|---|---|---|
| Tester | Ramiah Abu Dayeh | Completed |
| Instructor Review | Pending | Pending |
| Organization Review | Pending | Pending |

---

**Prepared by:** Ramiah Abu Dayeh  
**Date:** 18 July 2026