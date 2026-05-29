const { routes } = require("../data/constants/routes");

class CartsApi {
  create(cart, token) {
    return cy.apiRequest("POST", routes.api.carts, {
      body: cart,
      headers: {
        Authorization: token,
      },
    });
  }

  getById(cartId, token) {
    return cy.apiRequest("GET", `${routes.api.carts}/${cartId}`, {
      headers: {
        Authorization: token,
      },
    });
  }

  cancel(token) {
    return cy.apiRequest("DELETE", `${routes.api.carts}/cancelar-compra`, {
      headers: {
        Authorization: token,
      },
    });
  }
}

module.exports = new CartsApi();
