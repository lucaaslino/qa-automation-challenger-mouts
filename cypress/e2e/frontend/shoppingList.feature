@frontend @shopping-list
Feature: Frontend shopping list

  Background:
    Given the customer is signed in

  Scenario: Add a product to the shopping list
    Given the "Logitech MX Vertical" product is available for the shopping list
    When the customer adds the selected product to the shopping list
    Then the shopping list should show the selected product
