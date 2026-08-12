// const { Given, When, Then } = require('@cucumber/cucumber')
// const {POManager} = require('../../pageobjects/POManager');
// const { expect} = require('@playwright/test');
// const playwright = require('playwright/test'); 
// const dataset = require('../../utils/placeorderTestData.json');


import { Given, When, Then } from '@cucumber/cucumber';
import { expect, test as playwright } from '@playwright/test';
import POManager from '../../pageobjects/POManager.js';

import dataset from '../../utils/placeorderTestData.json' assert { type: 'json' };



Given('a login to Ecommerce2 application with {string} and {string}', async function (string, string2)
{
        
    const userName = page.locator('#username');
              const signIn = page.locator("#signInBtn");
              const cardTitles =  page.locator(".card-body a");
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
    