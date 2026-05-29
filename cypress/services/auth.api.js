const { routes } = require("../data/constants/routes");

class AuthApi {
  login(credentials) {
    return cy.apiRequest("POST", routes.api.login, {
      body: credentials,
    });
  }
}

module.exports = new AuthApi();
