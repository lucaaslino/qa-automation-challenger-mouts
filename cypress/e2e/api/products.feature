@api @products
Feature: Products API

  Background:
    Given an authenticated administrator is available

  Scenario: Register a product
    Given an authenticated administrator has a product payload
    When the product is created through the API
    Then the response should contain the created product id

  Scenario: Find a product by id
    Given a product is registered through the API
    When the product is requested by id
    Then the product response should return the registered product

  Scenario: Update a product
    Given a product is registered through the API
    And updated product data is ready
    When the product is updated through the API
    Then the response should confirm the product was updated
    And the product API should return the updated product
