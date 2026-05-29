@frontend @admin
Feature: Admin management

  Background:
    Given the administrator is signed in

  Scenario: Register a user from the admin area
    Given a new customer profile is ready for admin registration
    When the administrator creates the customer profile
    Then the user list should show the created customer profile

  Scenario: Register a mattress product from the admin area
    Given a new mattress product is ready for registration
    When the administrator creates the mattress product
    Then the product list should show the created mattress product
