import {test, expect} from '@playwright/test'

test('@Web Practice site 1', async ({browser}) => {
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

//Radio button
await page.locator("[value='radio1']").click();
//  await page.pause();
await page.locator("[value='radio2']").check();
await expect(page.locator("[value='radio2']")).toBeChecked();
//  await page.pause();
 
//Dynamic dropdown
await page.getByPlaceholder("Type to Select Countries").pressSequentially("IND");
await page.getByText("India").nth(1).click();
await expect(page.getByPlaceholder("Type to Select Countries")).toHaveValue("India");
console.log(await page.getByPlaceholder("Type to Select Countries").inputValue());
//  await page.pause();

//Dropdown
await page.locator("#dropdown-class-example").selectOption("Option1");
await page.locator("#dropdown-class-example").selectOption("Option2");
await page.locator("#dropdown-class-example").selectOption("Option3");


//ChechBox
await page.locator("#checkBoxOption1").click();
await page.locator("#checkBoxOption2").check();
await page.locator("#checkBoxOption3").check();

//Switch Window
// const [newWindow] = await Promise.all([
// context.waitForEvent('page'),
// page.getByRole("button", {name:"Open Window"}).click()
// ])
// await newWindow.waitForLoadState();
// console.log(await newWindow.locator("span.inline-block").textContent());

//  //Switch Tab
// const [newTab] = await Promise.all([
//     context.waitForEvent('page'),
//     page.locator("#opentab").click()
// ])

// await newTab.waitForLoadState();
// console.log(await newTab.locator("span.inline-block").textContent());

 //Alert
await page.getByPlaceholder("Enter Your Name").fill("Yash");
page.on('dialog', dialog => dialog.accept());
await page.getByRole("button", {name:"Alert"}).click();

await page.getByRole("button", {name:"Confirm"}).click();

 //Web Table1

 
 //Web Table2

 //Hidden Element
await expect(page.locator("#displayed-text")).toBeVisible();
console.log(await page.locator("#displayed-text").isVisible());
await page.locator("#hide-textbox").click();
await expect(page.locator("#displayed-text")).toBeHidden();

 //Mouse Hover
await page.getByRole("button", {name:"Mouse Hover"}).hover();
await page.getByRole('link', { name: 'Reload' }).click();


 //Iframe
const iframePage = page.frameLocator("#courses-iframe");
// await iframePage.locator("li.gf-li a[href*='course']").click();
await iframePage.getByRole('link', { name: 'Courses', exact: true }).click();

})