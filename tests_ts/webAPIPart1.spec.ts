import { test, expect, request } from '@playwright/test'
const loginPayLoad = { userEmail: "yashajaiswal7@gmail.com", userPassword: "Rahul12345" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let token:any;
let orderId:any;


test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const apiLoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayLoad
        })
    await expect(apiLoginResponse.ok()).toBeTruthy();
    const apiResponseJson = await apiLoginResponse.json();
    token = apiResponseJson.token;
    console.log(token);

    const apiOrderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderPayLoad,
            headers:
            {
                'Authorization': token,
                'content-type': 'application/json'
            },
        })
    const apiOrderJson = await apiOrderResponse.json();
    console.log(apiOrderJson);
    orderId = apiOrderJson.orders[0];

});

test('@API Client App Login and order', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
    await page.goto("https://rahulshettyacademy.com/client/");

    await page.getByRole('button', { name: '  ORDERS' }).click();
    await page.locator("tbody").waitFor();
    const row = page.locator("tbody tr");
    console.log(await row.count())
    console.log("Row count")
    // for (let i = 0; i<await row.count(); ++i) {
    //     const rowOrderId = await row.nth(i).locator("th").textContent();
    //     console.log(rowOrderId+" Order id1");
    //     console.log(orderId+" Order id2");
    //     if (rowOrderId.includes(orderId)){
    //         await row.nth(i).getByRole("button", {name: "View"}).click();
    //         break;
    //     }
    // }
    // await page.pause();


    // WE JUST REFACTOR THE FOR LOOP CODE USING FILTER
    await row.filter({hasText : orderId}).getByRole("button", {name: "View"}).click();

    const orderIdDetails = await page.locator(".col-text").visible().textContent();
    console.log(orderIdDetails)
    await expect(orderId.includes(orderIdDetails)).toBeTruthy();

})