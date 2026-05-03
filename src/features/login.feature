@login
Feature: User Login
  As a registered user
  I want to login to SauceDemo
  So that I can access the product inventory

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login with valid credentials
    When I enter username "standard_user" and password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page

  @regression
  Scenario: Failed login with invalid password
    When I enter username "invalid_user" and password "wrong_pass"
    And I click the login button
    Then I should see an error message

  @regression
  Scenario: Failed login with invalid username
    When I enter username "bad_username" and password "secret_sauce"
    And I click the login button
    Then I should see an error message

  @regression
  Scenario: Failed login with empty fields
    When I enter username "" and password ""
    And I click the login button
    Then I should see an error message

  @regression
  Scenario: Failed login with locked out user
    When I enter username "locked_out_user" and password "secret_sauce"
    And I click the login button
    Then I should see an error message

  @regression
  Scenario: Successful logout
    Given I am logged in as "standard_user"
    When I open the burger menu
    And I click logout
    Then I should be on the login page

  @regression
  Scenario: performance_glitch_user can still log in despite slow response
    When I enter username "performance_glitch_user" and password "secret_sauce"
    And I click the login button
    Then I should be redirected to the inventory page
