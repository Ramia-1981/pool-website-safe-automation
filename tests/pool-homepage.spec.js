import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { homepageNavigationItems } from '../data/navigationData.js';
import { skipIfSecurityVerification } from '../utils/security-verification.js';

test.describe('Pool Website - Safe Homepage Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);

    const response = await homePage.open();

    await skipIfSecurityVerification(page);

    expect(
      response,
      'Homepage should return a valid response'
    ).not.toBeNull();

    expect(
      response.ok(),
      `Homepage returned HTTP status ${response.status()}`
    ).toBeTruthy();

    await expect(homePage.body).toBeVisible();
  });

  test('Homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(/pool\.org\.il/);
    await expect(homePage.body).toBeVisible();
  });

  test('Main navigation items are visible', async () => {
    for (const item of homepageNavigationItems) {
      const navigationLink = homePage.navigationLink(item);

      await expect(
        navigationLink,
        `Navigation item should be visible: ${item}`
      ).toBeVisible();
    }
  });

  test('Header action buttons are visible', async () => {
    await expect(
      homePage.personalAreaButton,
      'Personal area button should be visible'
    ).toBeVisible();

    await expect(
      homePage.policyCheckButton,
      'Policy check button should be visible'
    ).toBeVisible();
  });
});