const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');

const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));


    //practice@abcd.com  - Welcome@123
    // placing the order, extract orderID , search for that orderID in the ist and view details

test('Adding product to cart', async ({page})=>
{
    const poManager = new POManager(page);
    
    const products = page.locator(".card-body");

    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(dataset.username, dataset.password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProduct(dataset.productName);
    await dashboardPage.navigateToCart();


    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    
    expect(bool).toBeTruthy();

    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) 
    {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India")
         {
         await dropdown.locator("button").nth(i).click();
         break;
        
        }
    }

    expect(page.locator(".user__name [type='text']").first()).toHaveText(dataset.username);
    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    const rows = await page.locator("tbody tr");
    for(let i=0; i< await rows.count(); ++i)
    {
        const rowOrderID = await rows.nth(i).locator("th").textContent();
        if(orderID.includes(rowOrderID))
        {
            await rows.nth(i).locator("button").first().click();
           // await page.pause();
            break;
           
        }
    }
    //await page.pause();

     const orderIdDetails = await page.locator(".col-text").textContent();
     expect(orderID.includes(orderIdDetails)).toBeTruthy();


});