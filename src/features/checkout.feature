@checkout
Feature: Checkout Process
  As a logged in user
  I want to complete the checkout process
  So that I can place an order

  Background:
    Given I am logged in as "standard_user"
    And I have added the backpack to the cart

  @smoke
  Scenario: Complete checkout with valid information
    When I proceed to checkout
    And I fill in checkout information with "John" "Doe" "12345"
    And I click continue
    And I complete the order
    Then I should see the order confirmation page

  @regression
  Scenario: Checkout fails when first name is missing
    When I proceed to checkout
    And I fill in checkout information with "" "Doe" "12345"
    And I click continue
    Then I should see a checkout error message

  @regression
  Scenario: Checkout fails when last name is missing
    When I proceed to checkout
    And I fill in checkout information with "John" "" "12345"
    And I click continue
    Then I should see a checkout error message

  @regression
  Scenario: Checkout fails when postal code is missing
    When I proceed to checkout
    And I fill in checkout information with "John" "Doe" ""
    And I click continue
    Then I should see a checkout error message

  @regression
  Scenario: Checkout cancel returns to cart page
    When I proceed to checkout
    And I click cancel
    Then I should be on the cart page

  @smoke
  Scenario: Checkout step two shows correct subtotal and total with tax
    Given I have added the bike light to the cart
    When I proceed to checkout
    And I fill in checkout information with "John" "Doe" "12345"
    And I click continue
    Then I should see "Sauce Labs Backpack" in the order summary
    And I should see "Sauce Labs Bike Light" in the order summary
    And the subtotal should be "$39.98"
    And the tax should be "$3.20"
    And the order total should be "$43.18"

  @regression
  Scenario: Checkout validation shows First Name is required
    When I proceed to checkout
    And I fill in checkout information with "" "Doe" "12345"
    And I click continue
    Then I should see the error "Error: First Name is required"

  @regression
  Scenario: Checkout validation shows Last Name is required
    When I proceed to checkout
    And I fill in checkout information with "John" "" "12345"
    And I click continue
    Then I should see the error "Error: Last Name is required"

  @regression
  Scenario: Checkout validation shows Postal Code is required
    When I proceed to checkout
    And I fill in checkout information with "John" "Doe" ""
    And I click continue
    Then I should see the error "Error: Postal Code is required"
