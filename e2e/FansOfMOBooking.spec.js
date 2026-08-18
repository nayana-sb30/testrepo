import { test, expect } from '@playwright/test';
import MOHomePage from '../pageobjects/MOHomePage.js';

test.describe.serial('Fans of M.O. - Booking entry points', () => {
  let context;
  let page;
  let home;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    home = new MOHomePage(page);
  });

  test.afterAll(async () => {
    await context?.close();
  });

  test.afterEach(async ({}, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus && page) {
      const screenshot = await page.screenshot();
      await testInfo.attach('screenshot-on-failure', { body: screenshot, contentType: 'image/png' });
    }
  });

  test('Open homepage, accept cookies and access Book Stay', async () => {
    await home.goToHome();
    await expect(page).toHaveTitle(/Mandarin Oriental/i);

    await home.acceptAllCookiesIfPresent();

    await expect(home.bookStayBtn.first()).toBeVisible();
    await home.clickBookStay();

    // Light scrolls reflecting exploration from the automation run
    await home.scrollDown(3);

    // Keep a basic post-action assertion to ensure we are still on the expected site
    await expect(page).toHaveTitle(/Mandarin Oriental/i);
  });
});
