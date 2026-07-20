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
| Report Version | 2.0 |
| Report Date | 20 July 2026 |
| Tester | Ramiah Abu Dayeh |
| Testing Type | UI Automation Testing |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Operating System | Windows |

---

## 2. Project Context

This defect was detected during an independent automation practice project.

The project was not requested by the company and is not an official company testing activity.

It was created for learning, technical practice and QA portfolio development.

---

## 3. Defect Summary

| Defect ID | Defect Title | Severity | Priority | Status |
|---|---|---|---|---|
| DEFECT-001 | Missing Waze or Google Maps navigation links on the branches page | Medium | Medium | Open |

---

# DEFECT-001

## Missing Waze or Google Maps Navigation Links

### General Information

| Field | Details |
|---|---|
| Defect ID | DEFECT-001 |
| Area | Branches and Service Centers |
| Page | Branches Page |
| Defect Type | Functional / Usability |
| Severity | Medium |
| Priority | Medium |
| Status | Open |
| Reproducibility | Reproducible when the page is accessible |
| Detection Method | Playwright Automated UI Test |

---

## Description

The branches page displays branch-related information, but the automation did not detect valid navigation links to Waze or Google Maps.

The automated test searched the page for supported map-navigation links and found zero matching results.

---

## Preconditions

1. The Pool public website is available.
2. The branches page is accessible.
3. The website is not displaying Security Verification.
4. Playwright and Chromium are installed.
5. The test is executed with one worker.

---

## Test Environment

| Field | Value |
|---|---|
| Website | https://pool.org.il/ |
| Browser | Chromium |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Operating System | Windows |
| Execution Command | `npm run test:defect` |

---

## Steps to Reproduce Manually

1. Open the Pool public website.
2. Navigate to the Branches and Service Centers page.
3. Locate the branch information and displayed addresses.
4. Check whether a Waze or Google Maps navigation link is available.
5. Try to open the branch location using a supported map service.

---

## Automated Reproduction

The automated test opens the branches page and searches for links containing:

```text
waze.com
google.com/maps
maps.google
goo.gl/maps
```

The test then counts the detected links.

---

## Expected Result

At least one valid Waze or Google Maps navigation link should be available for branch locations.

The navigation link should open the correct branch location in a supported map service.

---

## Actual Result

No supported Waze or Google Maps links were detected.

Automation output:

```text
Map navigation links found: 0
```

---

## Automated Result

Execution command:

```bash
npm run test:defect
```

Execution result:

```text
Map navigation links found: 0
1 passed (4.7s)
```

Playwright displays the execution as passed because the known defect was reproduced as expected.

This does not mean that the website functionality passed.

---

## Technical Validation

The map-link locators are stored inside:

```text
pages/BranchesPage.js
```

The automation searches for links containing the supported map domains.

The resulting link count was:

```text
0
```

The expected result requires the count to be greater than zero.

---

## Impact

Users cannot directly open branch locations in Waze or Google Maps from the branches page.

Possible impact includes:

- Users must copy the address manually.
- Users may enter the wrong address.
- Navigation to a branch takes additional time.
- Mobile usability is reduced.
- The branch-location experience is less convenient.

---

## Severity Justification

The defect is classified as **Medium Severity** because:

- The website remains available.
- The branches page can still be accessed.
- Branch information may still be displayed.
- Users can search for the address manually.
- The issue affects usability and navigation but does not block the entire website.

---

## Priority Justification

The defect is classified as **Medium Priority** because:

- It affects customer convenience.
- It appears on a public service page.
- It may affect both desktop and mobile users.
- Fixing it would improve the branch-location experience.

---

## Recommended Fix

Add a valid Waze or Google Maps navigation link for each relevant branch location.

Each navigation link should:

1. Contain a valid destination.
2. Open the correct branch location.
3. Be visible to the user.
4. Work on desktop and mobile devices.
5. Use a supported map service.
6. Avoid empty links or links containing only `#`.

---

## Retest Requirements

After the defect is fixed:

1. Run the branch map-links test again.
2. Confirm that the detected links count is greater than zero.
3. Confirm that every link contains a supported map domain.
4. Confirm that no link is empty.
5. Confirm that no link contains only `#`.
6. Manually verify that each link opens the correct branch location.
7. Run regression testing on the branches page.

---

## Acceptance Criteria

The defect can be closed when:

- At least one valid Waze or Google Maps link is available.
- The automated links count is greater than zero.
- Each navigation link contains a valid destination.
- The correct branch location opens.
- The automated test completes without reproducing the known defect.
- No new regression issue is introduced.

---

## Security Verification Note

Security Verification is not classified as this defect.

When the website displays Security Verification, the affected automated test is skipped.

The automation does not attempt to bypass the website security mechanism.

The defect is recorded only when the actual branches page loads and no supported map-navigation links are found.

---

## Final Status

| Field | Result |
|---|---|
| Defect Reproduced | Yes |
| Automated Evidence Available | Yes |
| Supported Map Links Found | 0 |
| Unexpected Automation Failure | No |
| Current Status | Open |
| Retest Required | Yes |
| Recommended Action | Add valid map-navigation links |

---

**Reported by:** Ramiah Abu Dayeh  
**Report Date:** 20 July 2026