import { test, expect } from '@playwright/test';
 
test.describe.configure({mode:'parallel'});

//test.describe.configure({mode:'serial'});


test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    
    await page.getByLabel("Employed").check();  // either we can use click or check
    await page.getByLabel("Gender").selectOption("Female");
    
})
test('working on Get by placeholder', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByPlaceholder("Password").fill("Welcome@123");
    await page.getByRole("button", {name:'Submit'}).click();
    await page.getByText(" The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    
});