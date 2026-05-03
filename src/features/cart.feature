@cart
Feature: Shopping Cart
  As a logged in user
  I want to manage items in my cart
  So that I can prepare my order

  Background:
    Given I am logged in as "standard_user"

  @smoke
  Scenario: Add single item to cart
    Given the cart is empty
    When I add the backpack item to the cart
    Then the cart link should contain "1"

  @regression
  Scenario: Add multiple items to cart
    Given the cart is empty
    When I add 3 items to the cart
    Then the cart link should contain "3"

  @smoke
  Scenario: Remove item from cart via cart page
    Given I have added the backpack to the cart
    When I navigate to the cart page
    Then the cart should contain item "Sauce Labs Backpack"
    And the cart link should contain "1"
    When I remove the backpack from the cart page
    Then the cart badge should not be visible
    And the cart should not contain item "Sauce Labs Backpack"

  @regression
  Scenario: Cart persists after navigating away
    Given I have added the backpack to the cart
    When I navigate to the cart page
    And I click continue shopping
    And I navigate to the cart page
    Then the cart should contain item "Sauce Labs Backpack"

  @regression
  Scenario: Cart page shows correct item details
    Given I have added the backpack to the cart
    When I navigate to the cart page
    Then the cart should contain item "Sauce Labs Backpack"
    And the cart item price should be "$29.99"

  @regression
  Scenario: Continue shopping keeps cart state
    Given I have added the backpack to the cart
    When I navigate to the cart page
    And I click continue shopping
    Then the cart link should contain "1"
    And the backpack button should show "Remove"

  @regression
  Scenario: Cannot proceed to checkout with empty cart
    Given the cart is empty
    When I navigate to the cart page
    Then the checkout button should be disabled
