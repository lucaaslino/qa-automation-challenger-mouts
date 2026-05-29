@frontend @catalog
Feature: Frontend catalog

  Background:
    Given the customer is signed in

  Scenario: Search for an existing product
    When the customer searches for "Logitech"
    Then the catalog should show products matching "Logitech"

  Scenario: Search for a product that does not exist
    When the customer searches for "Unknown Product 9876"
    Then no products should be displayed in the catalog

  Scenario: Access product details
    Given the "Logitech MX Vertical" product exists
    When the customer opens the product details
    Then the product detail page should show the selected product information
