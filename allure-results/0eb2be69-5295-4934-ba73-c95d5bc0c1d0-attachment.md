# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientPO.spec.js >> @Web Client App Login For ADIDAS ORIGINAL
- Location: tests_js\clientPO.spec.js:8:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.cartSection h3').first()
Expected: "ADIDAS ORIGINAL"
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('.cartSection h3').first() with timeout 10000ms
  - waiting for locator('.cartSection h3').first()

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart"
    - listitem:
      - button "Sign Out"
- heading "My Cart" [level=1]
- button "Continue Shopping❯"
- heading "No Products in Your Cart !" [level=1]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | const { ManagerPage } = require('../pageObjects/ManagerPage');
  3  | const dataset = JSON.parse(JSON.stringify(require("../utils/clientPOTestData.json")));
  4  | const { customtestPO } = require('../utils/dataFixtures')
  5  | let orderId;
  6  | 
  7  | for (const data of dataset) {
  8  |     test(`@Web Client App Login For ${data.productName}`, async ({ page }) => {
  9  |         const managerPage = new ManagerPage(page);
  10 |         const loginPage = managerPage.getLoginPage();
  11 |         const dashboardPage = managerPage.getDashboardPage();
  12 |         const cartPage = managerPage.getCartPage();
  13 |         const ordersPage = managerPage.getOrdersPage();
  14 |         await loginPage.launchWebsite();
  15 |         await loginPage.validLogin(data.username, data.password);
  16 |         await dashboardPage.addProductToCart(data.productName);
  17 |         await dashboardPage.navigateToCart();
> 18 |         await expect(cartPage.firstProduct).toHaveText(data.productName);
     |                                             ^ Error: expect(locator).toHaveText(expected) failed
  19 |         // await expect(cartPage.validateCartProductName(data.productName)).toBeTruthy();
  20 |         await cartPage.clickOnCheckoutbtn();
  21 |         await cartPage.placeOrder();
  22 |         await expect(cartPage.successfullMsg).toBeVisible();
  23 |         orderId = await cartPage.getOrderID();
  24 |         console.log(orderId);
  25 |         await cartPage.navigateToOrdersPaage();
  26 |         await ordersPage.viewOrderDetails(orderId);
  27 |     });
  28 | }
  29 | 
  30 | customtestPO("@Web Data share using fixture", async ({ page, testDataForOrder }) => {
  31 |     const managerPage = new ManagerPage(page);
  32 |     const loginPage = managerPage.getLoginPage();
  33 |     const dashboardPage = managerPage.getDashboardPage();
  34 |     const cartPage = managerPage.getCartPage();
  35 |     const ordersPage = managerPage.getOrdersPage();
  36 |     await loginPage.launchWebsite();
  37 |     await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
  38 |     await dashboardPage.addProductToCart(testDataForOrder.productName);
  39 |     await dashboardPage.navigateToCart();
  40 |     await expect(cartPage.firstProduct).toHaveText(testDataForOrder.productName);
  41 |     await cartPage.clickOnCheckoutbtn();
  42 |     await cartPage.placeOrder();
  43 |     await expect(cartPage.successfullMsg).toBeVisible();
  44 |     orderId = await cartPage.getOrderID();
  45 |     console.log(orderId);
  46 |     await cartPage.navigateToOrdersPaage();
  47 |     await ordersPage.viewOrderDetails(orderId);
  48 | });
  49 | 
```