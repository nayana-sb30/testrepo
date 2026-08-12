const {test, expect} = require('@playwright/test');

test('browser context playwright test', async ({browser})=>
{
    //chrome - plugins/cookies
    const content = await browser.newContext();
    const page = await content.newPage();
    await page.goto("https://rahulshettyacademy.com//loginpagePractise/");
    console.log(await page.title());


});
//
test('page playwright test', async ({browser,page})=>
{
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

// if you want to run only one test then you can define 'only' keyword in your test
// test.only('page playwright test only', async ({browser,page})=>
// {
//     await page.goto("https://google.com");

// });

