Feature: Ecommerce Validation

    Scenario Outline: Place the Order
        Given Login on Ecommerce site using "yashajaiswal7@gmail.com" and "Rahul12345"
        When Add "<Iteam>" to cart
        Then Verify "<Iteam>" is displayed in the cart
        When Enter valid details and place the order
        Then Verify the order details present in the order history

        Examples:
            | Iteam           |
            | ADIDAS ORIGINAL |
            | ZARA COAT 3     |
            | iphone 13 pro   |