import{Page, Locator} from '@playwright/test'
export class OrdersPage{

    page: Page;
    orderIdList: Locator;

    constructor(page: Page){
        this.page = page;
        this.orderIdList = page.locator("tbody>tr");
    }

    async viewOrderDetails(orderId: string){
        console.log(await this.orderIdList.first().textContent());
        console.log(this.orderIdList.filter({hasText : orderId}).textContent())
        await this.orderIdList.filter({hasText : orderId}).getByRole("button", {name: "View"}).click();
        await this.page.waitForLoadState("networkidle");
    }
}