import {test, expect, request} from '@playwright/test';
import {customTest} from "../utils_ts/fixtures.js";



 customTest('@API Fixtures Demo', async ({ authenticatedPage, createOrder }) => {
  await authenticatedPage.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders");

   await authenticatedPage.locator("tbody").waitFor();
      const row:any = authenticatedPage.locator("tbody tr");
      console.log(await row.count())
      console.log("Row count")
      for (let i = 0; i<await row.count(); ++i) {
          const rowOrderId:any = await row.nth(i).locator("th").textContent();
          console.log(rowOrderId+" Order id1");
          console.log(createOrder+" Order id2");
          if (rowOrderId.includes(createOrder)){
              await row.nth(i).getByRole("button", {name: "View"}).click();
              break;
          }
      }
      // await page.pause();
      const orderIdDetails:any = await authenticatedPage.locator(".col-text").visible().textContent();
      console.log(orderIdDetails)
      await expect(createOrder.includes(orderIdDetails)).toBeTruthy();
});