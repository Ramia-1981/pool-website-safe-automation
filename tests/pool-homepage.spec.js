import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { skipIfSecurityVerification } from '../utils/security-verification.js';

test.describe('Pool Website - Safe Homepage Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }, testInfo) => {
    homePage = new HomePage(page);

    const response = await homePage.open();

    await skipIfSecurityVerification(page, testInfo);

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

  test('TC_01 - Homepage loads successfully', async ({ page }) => {
    await expect(page).toHaveURL(/pool\.org\.il/);
    await expect(homePage.body).toBeVisible();
  });

  test('TC_02 - Main navigation items are visible', async () => {
    const navigationItems = [
      'רכישת ביטוח חובה',
      'ביטול פוליסה קיימת',
      'שירות לקוחות',
      'מוקד וסניפי הפול',
      'תביעות',
      'שאלות נפוצות',
    ];

    for (const item of navigationItems) {
      const navigationLink = homePage.navigationLink(item);

      await expect(
        navigationLink,
        `Navigation item should be visible: ${item}`
      ).toBeVisible();
    }
  });

  test('TC_03 - Header action buttons are visible', async () => {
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