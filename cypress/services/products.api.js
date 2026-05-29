const { routes } = require("../data/constants/routes");

class ProductsApi {
  create(product, token) {
    return cy.apiRequest("POST", routes.api.products, {
      body: product,
      headers: {
        Authorization: token,
      },
    });
  }

  getById(productId) {
    return cy.apiRequest("GET", `${routes.api.products}/${productId}`);
  }

  update(productId, product, token) {
    return cy.apiRequest("PUT", `${routes.api.products}/${productId}`, {
      body: product,
      headers: {
        Authorization: token,
      },
    });
  }

}

module.exports = new ProductsApi();
