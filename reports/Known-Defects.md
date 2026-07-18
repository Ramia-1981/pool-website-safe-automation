# Known Defects Report

## Pool Website Safe Automation

---

## 1. Document Information

| Field | Details |
|---|---|
| Document Type | Known Defects Report |
| Project Name | Pool Website Safe Automation |
| System Under Test | The Pool Public Website |
| Website URL | https://pool.org.il/ |
| Report Version | 1.0 |
| Report Date | 18 July 2026 |
| Tester | Ramiah Abu Dayeh |
| Testing Type | UI Automation Testing |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Operating System | Windows |

---

## 2. Defect Summary

| Defect ID | Related Test | Defect Title | Severity | Priority | Status |
|---|---|---|---|---|---|
| DEFECT-001 | TC_07 | Missing Waze or Google Maps navigation links on the branches page | Medium | Medium | Open |

---

# DEFECT-001

## Missing Waze or Google Maps Navigation Links

### General Information

| Field | Details |
|---|---|
| Defect ID | DEFECT-001 |
| Related Test Case | TC_07 |
| Area | Branches and Service Centers |
| Page | Branches Page |
| Defect Type | Functional / Usability |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Reproducibility | Reproducible when the page is not blocked by Security Verification |
| Detection Method | Playwright Automated UI Test |

---

## Description

The branches page displays branch information and addresses but does not provide valid navigation links to Waze or Google Maps.

The automation searched the page for links containing supported map-navigation domains and found zero matching links.

---

## Preconditions

1. The Pool public website is available.
2. The branches page can be accessed.
3. The website is not displaying Security Verification.
4. Chromium is installed through Playwright.
5. The test is executed with one worker.

---

## Test Data

| Field | Value |
|---|---|
| Page URL | https://pool.org.il/סניפי-פול/ |
| Browser | Chromium |
| Test Case | TC_07 |
| Execution Command | `npm run test:defect` |

---

## Steps to Reproduce Manually

1. Open the Pool public website.
2. Navigate to the Branches and Service Centers page.
3. Locate the displayed branch addresses.
4. Check whether the addresses or navigation controls provide links to Waze or Google Maps.
5. Attempt to identify a navigation option for opening the branch location in a map application.

---

## Automated Reproduction

The Playwright test searches for links matching the following navigation services:

```text
waze.com
google.com/maps
maps.google
goo.gl/maps
```

The test validates that at least one matching link exists.

---

## Expected Result

At least one valid Waze or Google Maps navigation link should be available for branch locations.

Selecting the navigation link should allow the user to open the relevant branch location in a supported map service.

---

## Actual Result

No valid Waze or Google Maps navigation links were detected on the branches page.

Automation output:

```text
Map navigation links found: 0
```

---

## Technical Validation

The automated test searches for the following selectors:

```css
a[href*="waze.com"]
a[href*="google.com/maps"]
a[href*="maps.google"]
a[href*="goo.gl/maps"]
```

The resulting locator count was:

```text
0
```

The assertion requires the count to be greater than zero.

---

## Automation Classification

The test is marked as an expected failure using Playwright known-defect handling.

This allows the automation to:

- Confirm that the defect still exists.
- Preserve the defect as visible technical evidence.
- Avoid classifying the known product defect as an unexpected framework failure.
- Detect a future behavioral change if valid map links are added.

The automated result may appear as:

```text
1 passed
```

with an expected-failure symbol beside TC_07.

This means the Known Defect test behaved as expected. It does not mean that the website functionality passed.

---

## Impact

Users cannot directly open branch locations in Waze or Google Maps from the branches page.

Possible user impact includes:

- Additional manual effort to copy an address.
- Increased possibility of entering the wrong address.
- Reduced usability on mobile devices.
- Slower navigation to a branch.
- Lower accessibility for users unfamiliar with the branch location.

---

## Severity Justification

The defect is classified as **Medium Severity** because:

- The branches page remains accessible.
- Branch information may still be displayed.
- The issue does not block the entire website.
- Users can potentially search for the address manually.
- The missing functionality negatively affects navigation and usability.

---

## Priority Justification

The defect is classified as **Medium Priority** because:

- It affects customer convenience.
- It is visible on a public service page.
- The issue can reduce the effectiveness of branch-location information.
- A fix would improve both desktop and mobile user experience.

---

## Recommended Fix

Add a valid navigation control for each relevant branch location.

Each control should use a correctly formatted URL for one or more supported services:

- Waze
- Google Maps

The link should:

1. Contain a valid destination.
2. Open the correct branch location.
3. Be visible and understandable to the user.
4. Work on desktop and mobile devices.
5. Open safely in the current tab or a new tab according to product requirements.

---

## Retest Requirements

After the defect is fixed:

1. Run TC_07 again.
2. Confirm that at least one valid map-navigation link is detected.
3. Validate that every detected link contains a supported domain.
4. Confirm that no link is empty.
5. Confirm that no link contains only `#`.
6. Manually verify that the destination corresponds to the correct branch.
7. Execute regression testing for the branches page.

---

## Acceptance Criteria

The defect can be closed when:

- Valid Waze or Google Maps links are available.
- The automated link count is greater than zero.
- Each navigation URL is valid.
- The selected map opens the intended branch location.
- TC_07 no longer detects the known defect.
- No regression issue is introduced on the branches page.

---

## Evidence

### Automated Evidence

```text
Test Case: TC_07
Detected Map Links: 0
Classification: Known Defect
Unexpected Automation Failures: 0
```

### Playwright Evidence

The project is configured to retain:

- HTML report
- Screenshot on failure
- Trace on failure
- Assertion details
- Console output

---

## Security Verification Note

Security Verification is not classified as this defect.

When the website displays a Security Verification page, the affected test is classified as:

```text
Blocked / Skipped
```

The automation does not attempt to bypass the website security mechanism.

DEFECT-001 is recorded only when the actual branches page is successfully loaded and no valid map-navigation links are detected.

---

## Final Status

| Field | Result |
|---|---|
| Defect Reproduced | Yes |
| Automated Evidence Available | Yes |
| Unexpected Automation Failure | No |
| Current Status | Open |
| Retest Required | Yes |
| Recommended Action | Add and validate map-navigation links |

---

**Reported by:** Ramiah Abu Dayeh  
**Report Date:** 18 July 2026