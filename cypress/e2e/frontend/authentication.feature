@frontend @authentication
Feature: Frontend authentication

  @customer
  Scenario: Register and sign in as a customer
    Given a new customer account is ready
    When the customer account is created from the signup page
    And the customer signs in with the created credentials
    Then the catalog page should be displayed

  @admin
  Scenario: Register and sign in as an administrator
    Given a new administrator account is ready
    When the administrator account is created from the signup page
    And the administrator signs in with the created credentials
    Then the admin dashboard should be displayed
