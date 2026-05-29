const { Given } = require("@badeball/cypress-cucumber-preprocessor");
const { routes } = require("../../../data/constants/routes");
const { buildUserCredentials } = require("../../../support/dataGenerator");

Given("the customer is signed in", () => {
  const customer = buildUserCredentials();

  cy.startFrontendSession(customer, routes.frontend.catalog);
});

Given("the administrator is signed in", () => {
  const administrator = buildUserCredentials({ isAdmin: true });

  cy.startFrontendSession(administrator, routes.frontend.adminHome);
});
