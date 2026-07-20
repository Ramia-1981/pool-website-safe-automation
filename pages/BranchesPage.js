export class BranchesPage {
  constructor(page) {
    this.page = page;

    this.url =
      'https://pool.org.il/%D7%A1%D7%A0%D7%99%D7%A4%D7%99-%D7%A4%D7%95%D7%9C/';

    this.pageHeading = page
      .getByRole('heading', { name: 'מוקד וסניפי הפול' })
      .first();

    this.mapLinks = page.locator(
      [
        'a[href*="waze.com"]',
        'a[href*="google.com/maps"]',
        'a[href*="maps.google"]',
        'a[href*="goo.gl/maps"]',
      ].join(', ')
    );
  }

  async open() {
    return this.page.goto(this.url, {
      waitUntil: 'domcontentloaded',
    });
  }

  async getMapLinksCount() {
    return this.mapLinks.count();
  }

  async getMapLinkHref(index) {
    return this.mapLinks.nth(index).getAttribute('href');
  }
}