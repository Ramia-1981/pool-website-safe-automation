import { test } from '@playwright/test';

export async function skipIfSecurityVerification(page) {
  const title = await page.title();
  const bodyText = await page.locator('body').innerText();

  const securityVerificationDetected =
    title.includes('Security Verification') ||
    bodyText.includes('Security Verification') ||
    bodyText.includes('Security Check') ||
    bodyText.includes('Verify you are human') ||
    bodyText.includes('אימות אבטחה') ||
    bodyText.includes('בדיקת אבטחה');

  if (securityVerificationDetected) {
    test.skip(true, 'Blocked by website Security Verification');
  }
}