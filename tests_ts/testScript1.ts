import { type Locator, type Page } from '@playwright/test'

let message: string = "Nikunj";
console.log(message);
const num: number = 77;
console.log(num);
let state: boolean = true;
console.log(state);
let arr: number[] = [1, 2, 3, 4, 5, 6, 7];
console.log(arr);

//Function
function add(a: number, b: number): number {
    return a + b;
}

//Object
let user: { name: string, age: number } = { name: "bob", age: 34 };

class CartPage {
    page: Page;
    btnCheckout: Locator;
    firstProduct: Locator;
    countryTextField: Locator;
    btnPlaceOrder: Locator;
    successfullMsg: Locator;
    orderID: Locator;
    btnOrders: Locator;

    constructor(page: Page) {
        this.page = page;
        this.btnCheckout = page.getByRole("button", { name: "Checkout" });
        this.firstProduct = page.locator(".cartSection h3").first();
        this.countryTextField = page.getByPlaceholder("Select Country");
        this.btnPlaceOrder = page.locator(".action__submit");
        this.successfullMsg = page.locator(".hero-primary");
        this.orderID = page.locator("tr .ng-star-inserted > td > label")
        this.btnOrders = page.getByRole("button", { name: "  ORDERS" });
    }
}