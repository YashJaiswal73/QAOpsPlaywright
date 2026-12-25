import { test, expect, request } from '@playwright/test'
const { customTest } = require('../utils/fixtures.js')

customTest("@API Network Intercept Response", async ({ authenticatedPage }) => {

    await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");
    // await authenticatedPage.pause();
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" })
    );

    await authenticatedPage.locator("button:has-text('View')").first().click();

    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();
})