@inventory
Feature: Inventory Page
  As a logged in user
  I want to interact with the product inventory
  So that I can find and manage items

  @regression
  Scenario: standard_user sees distinct product images
    Given I am logged in as "standard_user"
    Then all product images should be distinct

  @regression
  Scenario: problem_user sees broken (identical) product images
    Given I am logged in as "problem_user"
    Then all product images should share the same source

  @regression
  Scenario: Burger menu shows all navigation options
    Given I am logged in as "standard_user"
    When I open the burger menu
    Then I should see "All Items" in the menu
    And I should see "About" in the menu
    And I should see "Logout" in the menu
    And I should see "Reset App State" in the menu

  @regression
  Scenario: Sort items by name A to Z
    Given I am logged in as "standard_user"
    When I sort items by "Name (A to Z)"
    Then the items should be sorted alphabetically ascending

  @regression
  Scenario: Sort items by name Z to A
    Given I am logged in as "standard_user"
    When I sort items by "Name (Z to A)"
    Then the items should be sorted alphabetically descending

  @regression
  Scenario: Sort items by price low to high
    Given I am logged in as "standard_user"
    When I sort items by "Price (low to high)"
    Then the items should be sorted by price ascending

  @regression
  Scenario: Sort items by price high to low
    Given I am logged in as "standard_user"
    When I sort items by "Price (high to low)"
    Then the items should be sorted by price descending
