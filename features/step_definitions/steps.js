// const { Given, When, Then } = require('@cucumber/cucumber')
// const {POManager} = require('../../pageobjects/POManager');
// const { expect} = require('@playwright/test');
// const playwright = require('playwright/test'); 
// const dataset = require('../../utils/placeorderTestData.json');

import { Given, When, Then } from '@cucumber/cucumber';
import { expect, test as playwright } from '@playwright/test';
import POManager from '../../pageobjects/POManager.js';

import dataset from '../../utils/placeorderTestData.json' assert { type: 'json' };

Given('Login to the application with valid {string} and {string}', {timeout: 100*1000}, async function(username,password) 
 {
    // const browser = await playwright.chromium.launch({headless: false});
    // const context = await browser.newContext();
    // const page = await context.newPage();
	//   this.poManager = new POManager(page);
    const products = this.page.locator(".card-body");
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password)   

});

When('Add {string} to the cart', async function(productName)
 {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProduct(productName);
    await this.dashboardPage.navigateToCart();	
});

Then('Verify {string} is displayed in the cart', {timeout: 500*1000}, async function(productName)
 {
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
	
    
});

When('Enter valid details and place order', async function()
 {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderID = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderID);
});

Then('verify order is present in the order history', async function()
 {
	await this.dashboardPage.navigateToOrders();
       const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
       await ordersHistoryPage.searchOrderAndSelect(this.orderID);
       expect(this.orderID.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});


 Given('a login to Ecommerce2 application with {string} and {string}', {timeout: 100 * 1000}, async function (username,password) 
 {
        
     const userName = page.locator('#username');
          const signIn = page.locator("#signInBtn");
    //           const cardTitles =  page.locator(".card-body a");
              await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
              console.log(await this.page.title());
              //css 
             await userName.fill(username);
             await this.page.locator("[type='password']").fill(password);
             await signIn.click();   
            });
    
    
            Then('Verify Error message is displayed', async function () {
              await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
    
            })
    