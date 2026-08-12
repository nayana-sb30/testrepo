const {After, Before,BeforeStep,AfterStep,Status} = require('@cucumber/cucumber');
const {POManager} = require('../../pageobjects/POManager');
const playwright = require('@playwright/test');


Before(async function () {
     //This hook will be executed before all scenarios
     const browser = await playwright.chromium.launch({headless: false});
    const context = await browser.newContext();
    this.page = await context.newPage();
	 this.poManager = new POManager(this.page);
  });

  BeforeStep( function () {
  // This hook will be executed before all steps in a scenario with tag @foo
});

AfterStep(async function ({result})
 {
  // This hook will be executed before all steps in a scenario with tag @foo

  if (result.status === Status.FAILED)
     {
         await this.page.screenshot({path: 'screenshot1.png'});
     }
});


  After(function ({result}) {
  // Assuming this.driver is a selenium webdriver
  console.log("execution is done");
});