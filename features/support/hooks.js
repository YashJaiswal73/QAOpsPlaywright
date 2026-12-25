const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const playwright = require('@playwright/test')
const {ManagerPage} = require('../../pageObjects/ManagerPage');
const path = require('node:path');

Before(async function(){
 const browser = await playwright.chromium.launch({
        headless: false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.managerPage = new ManagerPage(this.page);
})

AfterStep(async function({result}){
    if(result.status === Status.FAILED){
        await this.page.screenshot({path:'FailedStep.png'});
    }
})

After(function(){
    console.log("End of the test case")
})