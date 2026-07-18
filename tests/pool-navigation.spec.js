import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { navigationLinks } from '../data/navigationData.js';
import { skipIfSecurityVerification } from '../utils/security-verification.js';

test.describe('Pool Website - Safe Navigation Tests', () => {
  test.describe.configure({ mode: 'serial' });

  let page;
  let homePage;
  let homepageResponse;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    homePage = new HomePage(page);
    homepageResponse = await homePage.open();
  });

  test.afterAll(async () => {
    await page?.close();
  });

  async function verifyHomepageIsReady(testInfo) {
    await skipIfSecurityVerification(page, testInfo);

    expect(
      homepageResponse,
      'Homepage should return a valid response'
    ).not.toBeNull();

    expect(
      homepageResponse.ok(),
      `Homepage returned HTTP status ${homepageResponse.status()}`
    ).toBeTruthy();

    await expect(homePage.body).toBeVisible();
  }

  async function verifySafeInternalLink(linkText) {
    const link = homePage.navigationLink(linkText);

    await expect(
      link,
      `Navigation link should be visible: ${linkText}`
    ).toBeVisible();

    const href = await homePage.getNavigationHref(linkText);

    expect(
      href,
      `Navigation link should contain an href: ${linkText}`
    ).not.toBeNull();

    expect(
      href,
      `Navigation link should not be empty: ${linkText}`
    ).not.toBe('');

    expect(
      href,
      `Navigation link should not contain only #: ${linkText}`
    ).not.toBe('#');

    const destination = new URL(href, page.url());

    expect(
      destination.hostname,
      `Navigation link should remain inside pool.org.il: ${linkText}`
    ).toMatch(/(^|\.)pool\.org\.il$/);
  }

for (const { testId, testName, linkText } of navigationLinks) {
  test(`${testId} - ${testName}`, async ({}, testInfo) => {
    await verifyHomepageIsReady(testInfo);
    await verifySafeInternalLink(linkText);
  });
}
});
