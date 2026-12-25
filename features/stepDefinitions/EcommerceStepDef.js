const { Given, When, Then } = require('@cucumber/cucumber');
const { ManagerPage } = require("../../pageObjects/ManagerPage");
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');

Given('Login on Ecommerce site using {string} and {string}',async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    this.loginPage = this.managerPage.getLoginPage();
    await this.loginPage.launchWebsite();
    await this.loginPage.validLogin(username, password);
});

When('Add {string} to cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.dashboardPage = this.managerPage.getDashboardPage();
    await this.dashboardPage.addProductToCart(productName);
});

Then('Verify {string} is displayed in the cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions
    this.cartPage = this.managerPage.getCartPage();
    await this.dashboardPage.navigateToCart();
    await expect(this.cartPage.firstProduct).toHaveText(productName);
});

When('Enter valid details and place the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    await this.cartPage.clickOnCheckoutbtn();
    await this.cartPage.placeOrder();
    await expect(this.cartPage.successfullMsg).toBeVisible();
    this.orderId = await this.cartPage.getOrderID();
    console.log(this.orderId);
});

Then('Verify the order details present in the order history', async function () {
    // Write code here that turns the phrase above into concrete actions
    this.ordersPage = this.managerPage.getOrdersPage();
    await this.cartPage.navigateToOrdersPaage();
    await this.ordersPage.viewOrderDetails(this.orderId);
});