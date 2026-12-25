import{test as baseTest, Page, request} from '@playwright/test';

export const customTest = baseTest.extend<{
    authenticatedPage: Page;
    createOrder: string;
}>({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.getByPlaceholder("email@example.com").fill("yashajaiswal7@gmail.com");
        await page.getByPlaceholder("enter your passsword").fill("Rahul12345");
        await page.locator("#login").click();
        await page.waitForLoadState('networkidle');
        await use(page);
    },

    createOrder: async ({ }, use) => {
        const loginPayLoad = { userEmail: "yashajaiswal7@gmail.com", userPassword: "Rahul12345" };
        const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
        const apiContext = await request.newContext();
        const apiLoginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayLoad
            })
        const apiResponseJson = await apiLoginResponse.json();
        const token = apiResponseJson.token;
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
        const orderId = apiOrderJson.orders[0];
        use(orderId);
    }
});