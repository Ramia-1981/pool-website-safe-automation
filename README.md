# Pool Website Safe Automation

A professional, safe, and non-destructive UI automation testing project for the Pool website, developed with Playwright and JavaScript.

The project validates public website functionality without submitting forms, creating records, modifying production data, deleting information, or performing load testing.

## Project Information

| Field | Details |
|---|---|
| Project Name | Pool Website Safe Automation |
| Website Under Test | https://pool.org.il/ |
| Tester | Ramiah Abu Dayeh |
| Testing Type | UI Automation Testing |
| Testing Approach | Black Box Testing |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| Browser | Chromium |
| Development Environment | Visual Studio Code |
| Architecture | Page Object Model |
| Test Design | Data-Driven Testing |
| Execution Mode | Sequential |
| Workers | 1 |

## Project Objectives

The main objectives of this project are:

- Validate that the public website loads successfully.
- Verify that important homepage components are visible.
- Validate the availability and integrity of internal navigation links.
- Detect missing Waze or Google Maps navigation links on the branches page.
- prevent false failures caused by website Security Verification.
- Produce clear HTML reports, screenshots, traces, and technical evidence.
- Perform automation safely without changing production data.

## Safety Scope

This project contains read-only and non-destructive automated tests.

The automation does not:

- Submit forms.
- Purchase or cancel insurance policies.
- Log in with customer accounts.
- Create, update, or delete production data.
- Upload files.
- Perform payments.
- Execute load or stress testing.
- Attempt to bypass website security controls.

Only public UI elements, links, page responses, and visible content are validated.

## Technologies and Practices

- Playwright Test
- JavaScript ES Modules
- Page Object Model
- Data-Driven Testing
- HTML Reporting
- Screenshot on failure
- Trace retention on failure
- Conditional Security Verification detection
- Expected-failure handling for known defects
- Sequential execution with one worker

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
└── README.md