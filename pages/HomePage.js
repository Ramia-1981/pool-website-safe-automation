// @ts-check

export class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://pool.org.il/';

    this.body = page.locator('body');

    this.personalAreaButton = page
      .locator('a:visible')
      .filter({ hasText: 'כניסה לפול אישי' })
      .first();

    this.policyCheckButton = page
      .locator('a:visible')
      .filter({
        hasText: /נהג\s*[–-]\s*בדיקה\s+ועיון\s+בפוליסה/,
      })
      .first();
  }

  async open() {
    return await this.page.goto(this.url, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  /**
 * @param {string} linkText
 */
  navigationLink(linkText) {
    return this.page
      .locator('a:visible, button:visible')
      .filter({ hasText: linkText })
      .first();
  }

  /**
 * @param {string} linkText
 */
  async getNavigationHref(linkText) {
    return await this.navigationLink(linkText).getAttribute('href');
  }
}