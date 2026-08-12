Feature: Login

  @smoke
  Scenario: Login to the application
    Given I access the website
    When I enter the valid credentials "practice@abcd.com" and "Welcome@123"
    Then I logged into the app