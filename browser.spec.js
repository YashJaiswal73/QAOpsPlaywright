import { test, expect } from '@playwright/test';
import { promises } from 'node:dns';

test('Launch browser', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
});

test('Login Page', async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('input#username');
    const password = page.locator('input#password');
    const productName = page.locator('.card-body a');
    const materialLink = page.locator("[href*= 'documents-request']"); 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        materialLink.click(),

    ]);
    const  text = await newPage.locator(".red").textContent();
    console.log(text);
    const arrText = text.split('@');
    const domain = arrText[1].split(' ')[0];
    // await page.pause();  //fill(domain);
    
    await userName.pressSequentially(domain, {delay:100});
    console.log(await userName.inputValue());
    // await userName.fill('rahulshettyacademy');
    // await password.fill('Learning@830$3mK2');
    // await page.locator('input#terms').check();
    // await page.locator('input#signInBtn').click();
    // console.log(await page.title());
    // await expect(page).toHaveTitle('ProtoCommerce');
    // console.log(await productName.first().textContent());
    // console.log(await productName.nth(1).textContent());
    // console.log(await productName.allTextContents());
    
});
