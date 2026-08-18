class ExampleDomainPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator('h1');
  }

  async gotoLoginPath() {
    await this.page.goto('https://example.com/login');
  }

  async getTitle() {
    return this.page.title();
  }
}

export default ExampleDomainPage;
