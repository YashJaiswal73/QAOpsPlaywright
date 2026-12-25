class OrdersPage{
    constructor(page){
        this.page = page;
        this.orderIdList = page.locator("tbody>tr");
    }

    async viewOrderDetails(orderId){
        console.log(await this.orderIdList.first().textContent());
        console.log(this.orderIdList.filter({hasText : orderId}).textContent())
        await this.orderIdList.filter({hasText : orderId}).getByRole("button", {name: "View"}).click();
        await this.page.waitForLoadState("networkidle");
    }
}
module.exports = {OrdersPage}