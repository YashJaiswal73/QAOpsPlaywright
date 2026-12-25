import { Page, Locator } from "@playwright/test";
export class CartPage {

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

    async clickOnCheckoutbtn() {
        await this.btnCheckout.click();
    }

    async placeOrder() {
        await this.countryTextField.pressSequentially("IND");
        await this.page.getByText("India").nth(1).click();
        console.log(await this.countryTextField.inputValue());
        await this.btnPlaceOrder.click();
    }

    async getOrderID() {
        let orderId: any = await this.orderID.textContent();
        orderId = orderId.split(" ");
        console.log(orderId);
        console.log(orderId[2]);
        return orderId[2];
    }

    async navigateToOrdersPaage() {
        await this.btnOrders.click();
        await this.page.waitForLoadState('networkidle');
    }
}