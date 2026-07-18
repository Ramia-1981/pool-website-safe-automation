import { test } from '@playwright/test';

const SECURITY_PATTERNS = [
  /security verification/i,
  /security check/i,
  /verify you are human/i,
  /human verification/i,
  /checking your browser/i,
  /just a moment/i,
  /captcha/i,
  /אימות אבטחה/i,
  /בדיקת אבטחה/i,
];

export async function skipIfSecurityVerification(page, testInfo) {
  const title = await page.title().catch(() => '');

  const bodyText = await page
    .locator('body')
    .innerText({ timeout: 5000 })
    .catch(() => '');

  const pageContent = `${title}\n${bodyText}`;

  const securityVerificationDetected = SECURITY_PATTERNS.some((pattern) =>
    pattern.test(pageContent)
  );

  if (!securityVerificationDetected) {
    return;
  }

  testInfo.annotations.push({
    type: 'blocked',
    description: 'Blocked by website Security Verification',
  });

  await testInfo.attach('security-verification-details', {
    body: pageContent.slice(0, 5000),
    contentType: 'text/plain',
  });

  test.skip(true, 'Blocked by website Security Verification');
}