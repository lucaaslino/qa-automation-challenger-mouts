const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const authApi = require("../../../services/auth.api");
const cartsApi = require("../../../services/carts.api");
const productsApi = require("../../../services/products.api");
const usersApi = require("../../../services/users.api");
const { buildCart } = require("../../../data/builders/cart.builder");
const { buildProduct } = require("../../../data/builders/product.builder");
const { buildUser } = require("../../../data/builders/user.builder");
const { apiAdmin } = require("../../../data/constants/users");

let customerToken;
let customerUser;
let adminToken;
let adminUser;
let productPayload;
let productId;
let cartPayload;
let cartId;

Given("an authenticated customer has an available product", () => {
  adminUser = apiAdmin;
  customerUser = buildUser();

  if (!adminToken) {
    usersApi.create(buildUser(adminUser)).then((response) => {
      expect([201, 400]).to.include(response.status);
    });

    loginWithRetry(adminUser).then((response) => {
      adminToken = response.body.authorization;
    });
  }

  usersApi.create(customerUser).then((response) => {
    expect(response.status).to.eq(201);
  });

  loginWithRetry(customerUser).then((response) => {
    customerToken = response.body.authorization;
  });

  cy.then(() => {
    productPayload = buildProduct({ quantity: 5 });

    createProductWithRetry(productPayload, adminToken).then((response) => {
      expect(response.status).to.eq(201);
      productId = response.body._id;
      cartPayload = buildCart(productId, 1);
    });
  });
});

Given("a cart is registered through the API", () => {
  cy.then(() => {
    createCartWithRetry(cartPayload, customerToken).then((response) => {
      expect(response.status).to.eq(201);
      cartId = response.body._id;
    });
  });
});

When("the cart is created through the API", () => {
  createCartWithRetry(cartPayload, customerToken).as("apiResponse");
});

When("the cart is requested by id", () => {
  cartsApi.getById(cartId, customerToken).as("apiResponse");
});

When("the cart is deleted and products are returned to stock", () => {
  cancelCartWithRetry(customerToken).as("apiResponse");
});

Then("the response should confirm the cart was created", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(201);
    expect(response.body.message).to.contain("sucesso");
    expect(response.body._id).to.be.a("string").and.not.be.empty;
  });
});

Then("the cart response should return the registered cart", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body._id).to.eq(cartId);
    expect(response.body.idUsuario).to.be.a("string").and.not.be.empty;
    expect(response.body.produtos).to.have.length(1);
    expect(response.body.produtos[0].idProduto).to.eq(productId);
    expect(response.body.produtos[0].quantidade).to.eq(1);
  });
});

Then("the response should confirm the cart was deleted and stock was restored", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.message).to.contain("Registro excluído com sucesso");
    expect(response.body.message).to.contain("Estoque dos produtos reabastecido");
  });
});

function createProductWithRetry(product, token, attempt = 1) {
  return productsApi.create(product, token).then((response) => {
    if ([401, 503].includes(response.status) && attempt < 10) {
      cy.wait(1500);
      return refreshAdminToken().then(() => createProductWithRetry(product, adminToken, attempt + 1));
    }

    return cy.wrap(response, { log: false });
  });
}

function createCartWithRetry(cart, token, attempt = 1) {
  return cartsApi.create(cart, token).then((response) => {
    if ([401, 503].includes(response.status) && attempt < 10) {
      cy.wait(1500);
      return refreshCustomerToken().then(() => createCartWithRetry(cart, customerToken, attempt + 1));
    }

    return cy.wrap(response, { log: false });
  });
}

function cancelCartWithRetry(token, attempt = 1) {
  return cartsApi.cancel(token).then((response) => {
    if ([401, 503].includes(response.status) && attempt < 10) {
      cy.wait(1500);
      return refreshCustomerToken().then(() => cancelCartWithRetry(customerToken, attempt + 1));
    }

    return cy.wrap(response, { log: false });
  });
}

function refreshAdminToken() {
  return loginWithRetry(adminUser).then((response) => {
    adminToken = response.body.authorization;
  });
}

function refreshCustomerToken() {
  return loginWithRetry(customerUser).then((response) => {
    customerToken = response.body.authorization;
  });
}

function loginWithRetry(user, attempt = 1) {
  return authApi.login({
    email: user.email,
    password: user.password,
  }).then((response) => {
    if (response.status !== 200 && attempt < 10) {
      cy.wait(1500);
      return loginWithRetry(user, attempt + 1);
    }

    expect(response.status).to.eq(200);
    return cy.wrap(response, { log: false });
  });
}
