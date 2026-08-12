const {test, expect} = require('@playwright/test');


test('Browser context page error login', async ({page})=>
{
     const loginPage = new LoginPage(page);
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value='Login']").click();
    //await page.waitForLoadState('networkidle');  // sometimes if we have network issue this loadstate will be flaky
    await page.locator(".card-body b").first().waitFor();
    const titles = await page.locator(".card-body b").allTextContents();

    console.log(titles);
  

});