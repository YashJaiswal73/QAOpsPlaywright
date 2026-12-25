# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: clientPO.spec.js >> Client App Login For ADIDAS ORIGINAL
- Location: tests\clientPO.spec.js:8:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.cartSection h3').first()

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: https://rahulshettyacademy.com/hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [aria-hidden] [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
```

# Test source

```ts
  1  | class CartPage{
  2  | 
  3  |     constructor(page){
  4  |         this.page = page;
  5  |         this.btnCheckout = page.getByRole("button",{name:"Checkout"});
  6  |         this.firstProduct = page.locator(".cartSection h3").first();
  7  |         this.countryTextField = page.getByPlaceholder("Select Country");
  8  |         this.btnPlaceOrder = page.locator(".action__submit");
  9  |         this.successfullMsg = page.locator(".hero-primary");
  10 |         this.orderID = page.locator("tr .ng-star-inserted > td > label")
  11 |         this.btnOrders = page.getByRole("button", {name:"  ORDERS"});
  12 |     }
  13 | 
  14 |     async validateCartProductName(productName){
  15 |         
> 16 |         const state = await productName.includes(this.firstProduct.textContent());
     |                                                                    ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  17 |         return state;
  18 |     }
  19 | 
  20 |     async clickOnCheckoutbtn(){
  21 |         await this.btnCheckout.click();
  22 |     } 
  23 | 
  24 |     async placeOrder(){
  25 |         await this.countryTextField.pressSequentially("IND");
  26 |         await this.page.getByText("India").nth(1).click();
  27 |         console.log(await this.countryTextField.inputValue());
  28 |         await this.btnPlaceOrder.click();
  29 |     }
  30 | 
  31 |     async getOrderID(){
  32 |         let orderId = await this.orderID.textContent();
  33 |         orderId = orderId.split(" ");
  34 |         console.log(orderId);
  35 |         console.log(orderId[2]);
  36 |         return orderId[2];
  37 |     }
  38 | 
  39 |     async navigateToOrdersPaage(){
  40 |         await this.btnOrders.click();
  41 |         await this.page.waitForLoadState('networkidle');
  42 |     }
  43 | }
  44 | module.exports = { CartPage }
```