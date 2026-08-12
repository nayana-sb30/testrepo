const {test, expect} = require('@playwright/test');

test("Hidden element validations", async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog', dialog=> dialog.accept());
    await page.locator("#confirmbtn").click();
   // await page.pause();
    //page.on('dialog', dialog=> dialog.dismiss());
    await page.locator("#mousehover").hover();



})