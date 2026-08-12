Feature: Ecommerce validation

  @Regression
  Scenario: placing the order
    Given Login to the application with valid "practice@abcd.com" and "Welcome@123"
    When Add "ZARA COAT 3" to the cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place order
    Then verify order is present in the order history