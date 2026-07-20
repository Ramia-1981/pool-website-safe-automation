export class HomePage {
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
    return this.page.goto(this.url, {
      waitUntil: 'domcontentloaded',
    });
  }

  navigationLink(linkText) {
    return this.page
      .locator('a:visible, button:visible')
      .filter({ hasText: linkText })
      .first();
  }

  async getNavigationHref(linkText) {
    return this.navigationLink(linkText).getAttribute('href');
  }
}