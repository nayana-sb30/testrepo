import { test, expect } from '@playwright/test';
import ExampleDomainPage from '../pageobjects/ExampleDomainPage.js';

test.describe.serial('Example.com placeholder login verification', () => {
  let context;
  let page;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
  });

  test.afterAll(async () => {
    await context?.close();
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot();
      await testInfo.attach('screenshot-on-failure', { body: screenshot, contentType: 'image/png' });
    }
  });

  test('should not have a real login page and display placeholder content', async () => {
    const examplePage = new ExampleDomainPage(page);

    await examplePage.gotoLoginPath();

    await expect(page).toHaveTitle(/Example Domain/i);
    await expect(examplePage.heading).toHaveText('Example Domain');

    await expect(page.locator('#userEmail')).toHaveCount(0);
    await expect(page.locator('#userPassword')).toHaveCount(0);
    await expect(page.getByRole('button', { name: /login/i })).toHaveCount(0);
  });
});
