# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: networkInterception2.spec.js >> Network Intercept Response
- Location: tests\networkInterception2.spec.js:4:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('You are not authorize to view this order')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('You are not authorize to view this order') with timeout 10000ms
  - waiting for getByText('You are not authorize to view this order')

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
- link "Continue Shopping❯":
  - /url: "#/dashboard"
- heading "ADIDAS ORIGINAL" [level=2]
- heading "$ 11500" [level=3]
- button "Add to Cart"
- heading "product details" [level=6]
- paragraph: Apple phone
- heading "Share It" [level=6]
- list:
  - listitem: 
  - listitem: 
  - listitem: 
  - listitem: 
  - listitem: 
```

# Test source

```ts
  1  | import { test, expect, request } from '@playwright/test'
  2  | const { customTest } = require('../utils/fixtures.js')
  3  | 
  4  | customTest("Network Intercept Response", async ({ authenticatedPage }) => {
  5  | 
  6  |     await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");
  7  |     await authenticatedPage.pause();
  8  |     await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
  9  |         route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" })
  10 |     );
  11 | 
  12 |     await authenticatedPage.locator("button:has-text('View')").first().click();
  13 | 
> 14 |     await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();
     |                                                                                           ^ Error: expect(locator).toBeVisible() failed
  15 | })
```