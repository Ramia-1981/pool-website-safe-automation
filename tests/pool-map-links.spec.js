import { test, expect } from '@playwright/test';
import { BranchesPage } from '../pages/BranchesPage.js';
import { skipIfSecurityVerification } from '../utils/security-verification.js';

test.describe('Pool Website - Branch Map Links Tests', () => {
  test(
    'Branch page contains valid Waze or Google Maps links',
    async ({ page }) => {
      const branchesPage = new BranchesPage(page);

      const response = await branchesPage.open();

      await skipIfSecurityVerification(page);

      expect(
        response,
        'Branches page should return a valid response'
      ).not.toBeNull();

      expect(
        response.ok(),
        `Branches page returned HTTP status ${response.status()}`
      ).toBeTruthy();

      await expect(
        branchesPage.pageHeading,
        'Branches page heading should be visible'
      ).toBeVisible();

      const linksCount = await branchesPage.getMapLinksCount();

      console.log(`Map navigation links found: ${linksCount}`);

      test.fail(
        linksCount === 0,
        'Known defect: No Waze or Google Maps navigation links are available on the branches page'
      );

      expect(
        linksCount,
        'At least one Waze or Google Maps link should be available'
      ).toBeGreaterThan(0);

      for (let index = 0; index < linksCount; index++) {
        const href = await branchesPage.getMapLinkHref(index);

        expect(href).not.toBeNull();
        expect(href).not.toBe('');
        expect(href).not.toBe('#');

        const isSupportedMapLink =
          href.includes('waze.com') ||
          href.includes('google.com/maps') ||
          href.includes('maps.google') ||
          href.includes('goo.gl/maps');

        expect(
          isSupportedMapLink,
          'Map link should use Waze or Google Maps'
        ).toBeTruthy();
      }
    }
  );
});