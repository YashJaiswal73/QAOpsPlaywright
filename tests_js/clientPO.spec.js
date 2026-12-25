import { test, expect } from '@playwright/test';
const { ManagerPage } = require('../pageObjects/ManagerPage');
const dataset = JSON.parse(JSON.stringify(require("../utils/clientPOTestData.json")));
const { customtestPO } = require('../utils/dataFixtures')
let orderId;

for (const data of dataset) {
    test(`@Web Client App Login For ${data.productName}`, async ({ page }) => {
        const managerPage = new ManagerPage(page);
        const loginPage = managerPage.getLoginPage();
        const dashboardPage = managerPage.getDashboardPage();
        const cartPage = managerPage.getCartPage();
        const ordersPage = managerPage.getOrdersPage();
        await loginPage.launchWebsite();
        await loginPage.validLogin(data.username, data.password);
        await dashboardPage.addProductToCart(data.productName);
        await dashboardPage.navigateToCart();
        await expect(cartPage.firstProduct).toHaveText(data.productName);
        // await expect(cartPage.validateCartProductName(data.productName)).toBeTruthy();
        await cartPage.clickOnCheckoutbtn();
        await cartPage.placeOrder();
        await expect(cartPage.successfullMsg).toBeVisible();
        orderId = await cartPage.getOrderID();
        console.log(orderId);
        await cartPage.navigateToOrdersPaage();
        await ordersPage.viewOrderDetails(orderId);
    });
}

customtestPO("@Web Data share using fixture", async ({ page, testDataForOrder }) => {
    const managerPage = new ManagerPage(page);
    const loginPage = managerPage.getLoginPage();
    const dashboardPage = managerPage.getDashboardPage();
    const cartPage = managerPage.getCartPage();
    const ordersPage = managerPage.getOrdersPage();
    await loginPage.launchWebsite();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
    await dashboardPage.addProductToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();
    await expect(cartPage.firstProduct).toHaveText(testDataForOrder.productName);
    await cartPage.clickOnCheckoutbtn();
    await cartPage.placeOrder();
    await expect(cartPage.successfullMsg).toBeVisible();
    orderId = await cartPage.getOrderID();
    console.log(orderId);
    await cartPage.navigateToOrdersPaage();
    await ordersPage.viewOrderDetails(orderId);
});
