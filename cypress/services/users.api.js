const { routes } = require("../data/constants/routes");

class UsersApi {
  create(user) {
    return cy.apiRequest("POST", routes.api.users, {
      body: user,
    });
  }

  getById(userId) {
    return cy.apiRequest("GET", `${routes.api.users}/${userId}`);
  }

  update(userId, user) {
    return cy.apiRequest("PUT", `${routes.api.users}/${userId}`, {
      body: user,
    });
  }

}

module.exports = new UsersApi();
