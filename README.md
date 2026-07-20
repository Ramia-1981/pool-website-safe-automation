# Pool Website Safe Automation

A Playwright automation project created independently for learning, practice, and portfolio development.

This project was not requested by the company and is not an official company project. It was created to apply and strengthen automation testing skills using the public Pool website.

## Project Overview

The project contains safe, read-only UI tests for selected public areas of the Pool website.

The automation does not submit forms, log in to customer accounts, purchase or cancel policies, modify production data, or attempt to bypass website security controls.

## Technologies

- Playwright
- JavaScript
- Chromium
- Visual Studio Code
- Page Object Model
- Data-Driven Testing
- HTML and JSON reporting

## Project Structure

```text
pool-website-safe-automation/
│
├── data/
│   └── navigationData.js
│
├── pages/
│   ├── HomePage.js
│   └── BranchesPage.js
│
├── reports/
│   ├── STR-Report.md
│   └── Known-Defects.md
│
├── tests/
│   ├── pool-homepage.spec.js
│   ├── pool-navigation.spec.js
│   └── pool-map-links.spec.js
│
├── utils/
│   └── security-verification.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Coverage

### Homepage Tests

- Homepage loads successfully
- Main navigation items are visible
- Header action buttons are visible

### Navigation Tests

The navigation tests use data stored in:

```text
data/navigationData.js
```

The following links are validated:

- Frequently Asked Questions
- Branches and Service Centers
- Existing Policy Cancellation

Each link is checked to confirm that:

- It is visible
- It contains an `href`
- The `href` is not empty
- The `href` is not only `#`
- The destination remains inside the `pool.org.il` domain

### Branch Map Links Test

The branches page is checked for valid navigation links to:

- Waze
- Google Maps

The current automated result is:

```text
Map navigation links found: 0
```

This issue is documented as a known defect.

## Page Object Model

Page elements and reusable actions are stored inside page classes.

### HomePage.js

Contains:

- Homepage URL
- Page body locator
- Personal area button locator
- Policy check button locator
- Navigation link methods

### BranchesPage.js

Contains:

- Branches page URL
- Page heading locator
- Waze and Google Maps link locators
- Map-link helper methods

## Data-Driven Testing

Navigation names and link texts are separated from the test logic and stored in:

```text
data/navigationData.js
```

This keeps test files cleaner and reduces duplicated code.

## Security Verification Handling

The public website may display a Security Verification page after repeated automated visits.

The project checks the page title and visible text for common Security Verification messages.

When Security Verification is detected, the affected test is skipped.

The automation does not attempt to bypass the website security mechanism.

## Safety

The project performs only safe and non-destructive checks.

It does not:

- Submit forms
- Log in to customer accounts
- Purchase insurance
- Cancel insurance policies
- Create or update records
- Delete production data
- Upload files
- Perform payments
- Run load or stress tests
- Bypass security controls

The Playwright configuration uses one worker and disables parallel execution to reduce traffic on the production website.

## Installation

Install the project dependencies:

```bash
npm install
```

Install the Playwright browser:

```bash
npx playwright install
```

## Execution

### List all tests without execution

```bash
npx playwright test --list
```

### Run the Smoke Suite

```bash
npm run test:smoke
```

Current validated result:

```text
6 passed
```

### Run the Known Defect Test

```bash
npm run test:defect
```

Current validated result:

```text
Map navigation links found: 0
1 expected failure detected
0 unexpected failures
```

Playwright may display the test as `1 passed` because the expected known defect was reproduced successfully. This does not mean the website functionality passed.

### Open the HTML Report

```bash
npm run test:report
```

## Reporting

The project is configured with:

- Console list reporter
- HTML reporter
- JSON reporter
- Screenshot on failure
- Trace retained on failure
- Video disabled

Generated execution files are excluded from GitHub through `.gitignore`.

## Current Results

| Suite | Result |
|---|---:|
| Smoke Tests | 6 Passed |
| Known Defect Tests | 1 Known Defect Detected |
| Unexpected Failures | 0 |

## Known Defect

The branches page currently does not provide detectable Waze or Google Maps navigation links.

Expected result:

```text
At least one valid Waze or Google Maps link should be available.
```

Actual result:

```text
Map navigation links found: 0
```

More information is available in:

```text
reports/Known-Defects.md
```

## Purpose

The purpose of this project is to:

- Practice Playwright automation
- Apply Page Object Model principles
- Practice Data-Driven Testing
- Improve JavaScript automation skills
- Build a professional QA portfolio
- Demonstrate safe testing against a public production website

## Author

**Ramiah Abu Dayeh**

QA Manual and Automation Testing  
Playwright and JavaScript