@api @users
Feature: Users API

  Scenario: Create a customer user
    Given a new customer user payload is ready
    When the user is created through the API
    Then the response should contain the created user id

  Scenario: Login with a registered user
    Given a registered customer user is available
    When the user logs in through the API
    Then the response should contain an authorization token

  Scenario: Update a customer user
    Given a registered customer user is available
    And updated customer user data is ready
    When the user is updated through the API
    Then the response should confirm the user was updated
    And the user API should return the updated data
