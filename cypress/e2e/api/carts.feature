@api @carts
Feature: Carts API

  Background:
    Given an authenticated customer has an available product

  Scenario: Create a cart with an available product
    When the cart is created through the API
    Then the response should confirm the cart was created

  Scenario: Find a cart by id
    Given a cart is registered through the API
    When the cart is requested by id
    Then the cart response should return the registered cart

  Scenario: Delete a cart and restock products
    Given a cart is registered through the API
    When the cart is deleted and products are returned to stock
    Then the response should confirm the cart was deleted and stock was restored
