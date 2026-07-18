// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run one test at a time to reduce traffic on the production website.
  fullyParallel: false,
  workers: 1,

  // Disable automatic retries to preserve accurate execution results.
  retries: 0,

  // Generate console, HTML, and JSON reports.
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'reports/test-results.json' }],
  ],

  use: {
    // Display the browser during test execution.
    headless: false,

    // Retain technical evidence only when a test fails.
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
  },

  // Use one browser project to reduce traffic on the production website.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});