import {test as baseTest} from "@playwright/test";
interface TestDataForOrder {
    username: string;
    password: string;
    productName: string;
}
export const customTestPO = baseTest.extend<{testDataForOrder: TestDataForOrder}>({
        testDataForOrder: {
            username: "yashajaiswal7@gmail.com",
            password: "Rahul12345",
            productName: "ADIDAS ORIGINAL"
        }
    }
) 
