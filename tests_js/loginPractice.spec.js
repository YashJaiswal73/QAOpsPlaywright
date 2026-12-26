const { test, expect } = require('@playwright/test');
const { LoginPracticePage } = require('../pageObjects/LoginPracticePage');
const { ShopPage } = require('../pageObjects/ShopPage');

test('login and verify iphone X is available in the shop', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);
    const shopPage = new ShopPage(page);

    await loginPage.launchWebsite();
    await loginPage.signIn('rahulshettyacademy', 'Learning@830$3mK2');

    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');
    await expect(shopPage.iphoneX).toBeVisible();
});
