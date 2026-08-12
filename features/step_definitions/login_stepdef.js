// //const { Given, When, Then } = require('@cucumber/cucumber')
// const {POManager} = require('../../pageobjects/POManager');
// //const { expect} = require('@playwright/test');
// const playwright = require('playwright/test'); 
// const dataset = require('../../utils/placeorderTestData.json');

import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import LoginPage from '../../pageobjects/LoginPage.js'; // NOTE: add .js extension for ES modules

import POManager from '../../pageobjects/POManager.js';

import { test as playwright } from '@playwright/test';
import dataset from '../../utils/placeorderTestData.json' assert { type: 'json' };



Given('I access the website',{timeout: 100*1000}, async function()    
 {
    // const browser = await playwright.chromium.launch();
    //     const context = await browser.newContext();
    //     const page = await context.newPage();
    //       this.poManager = new POManager(page);
          const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
	
    
});

When('I enter the valid credentials {string} and {string}', async function(username,password)
    {
        const loginPage = this.poManager.getLoginPage();
        await loginPage.validLogin(username,password)
	
});

Then('I logged into the app', async function()  {
	const dashboardPage = this.poManager.getDashboardPage();
      await dashboardPage.searchProduct();
});
