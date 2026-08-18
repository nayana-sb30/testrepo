class MOHomePage {
  constructor(page) {
    this.page = page;
    this.acceptCookiesBtn = page.locator('#onetrust-accept-btn-handler');
    this.bookStayBtn = page.locator('header .booking-activator, button.booking-activator');
  }

  async goToHome() {
    await this.page.goto('https://www.mandarinoriental.com/en', { waitUntil: 'domcontentloaded' });
  }

  async acceptAllCookiesIfPresent() {
    try {
      if (await this.acceptCookiesBtn.isVisible()) {
        await this.acceptCookiesBtn.click();
        await this.acceptCookiesBtn.waitFor({ state: 'detached', timeout: 10000 }).catch(() => {});
      }
    } catch (_) {
      // no-op if banner not present
    }
  }

  async clickBookStay() {
    await this.bookStayBtn.first().waitFor({ state: 'visible', timeout: 10000 });
    await this.bookStayBtn.first().click();
  }

  async scrollDown(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.page.mouse.wheel(0, 1200);
      await this.page.waitForTimeout(300);
    }
  }
}

export default MOHomePage;
