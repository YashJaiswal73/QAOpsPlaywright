
const base1 = require('@playwright/test');

exports.customtestPO = base1.test.extend({
        testDataForOrder: {
            username: "yashajaiswal7@gmail.com",
            password: "Rahul12345",
            productName: "ADIDAS ORIGINAL"
        }
    }
) 
