const {test, expect} = require('@playwright/test');


test('Basic login test', async ({browser})=>
{
    //chrome - plugins/cookies
    const content = await browser.newContext();
    const page = await content.newPage();
    await page.goto("https://rahulshettyacademy.com//loginpagePractise/");
    console.log(await page.title());
    //css - playwright predominantly supports css , xpath is not suggested

    //tagname#idname ( for id we use # )

    //to enter the value we use 2 methods type, fill
    // but in latest playwright they deprecated type, made one method fill
    await page.locator('#username').fill("rahulshetty");
    //another - [attributename='attribute value']
    await page.locator("[name='password']").fill("learning");
    
    await page.locator("#signInBtn").click();

    console.log(await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

});

test('login test', async ({browser})=>
{
    const content = await browser.newContext();
    const page = await content.newPage();

    const userName = page.locator('#username');
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto("https://rahulshettyacademy.com//loginpagePractise/");
    console.log(await page.title());
   
    await userName.fill("rahulshetty");
    await page.locator("[name='password']").fill("learning");
    
    await signIn.click();

    console.log(await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText('Incorrect');

    await userName.fill("")
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    // there are 2 ways to fetch the element
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(0).textContent());
    console.log(await cardTitles.nth(3-1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});


