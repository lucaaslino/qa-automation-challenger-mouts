const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const authApi = require("../../../services/auth.api");
const productsApi = require("../../../services/products.api");
const usersApi = require("../../../services/users.api");
const { buildProduct } = require("../../../data/builders/product.builder");
const { buildUser } = require("../../../data/builders/user.builder");
const { apiAdmin } = require("../../../data/constants/users");

let adminToken;
let adminUser;
let productPayload;
let updatedProductPayload;
let productId;

Given("an authenticated administrator is available", () => {
  if (adminToken) {
    return;
  }

  adminUser = apiAdmin;

  usersApi.create(buildUser(adminUser)).then((response) => {
    expect([201, 400]).to.include(response.status);
  });

  loginWithRetry(adminUser).then((response) => {
    adminToken = response.body.authorization;
  });
});

Given("an authenticated administrator has a product payload", () => {
  productPayload = buildProduct();
});

Given("a product is registered through the API", () => {
  productPayload = buildProduct();

  createProductWithRetry(productPayload, adminToken).then((response) => {
    expect(response.status).to.eq(201);
    productId = response.body._id;
  });
});

Given("updated product data is ready", () => {
  updatedProductPayload = buildProduct({
    name: productPayload.nome,
    price: productPayload.preco + 10,
    description: "Updated product description",
    quantity: 7,
  });
});

When("the product is created through the API", () => {
  createProductWithRetry(productPayload, adminToken).as("apiResponse");
});

When("the product is requested by id", () => {
  productsApi.getById(productId).as("apiResponse");
});

When("the product is updated through the API", () => {
  updateProductWithRetry(productId, updatedProductPayload, adminToken).as("apiResponse");
});

Then("the response should contain the created product id", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(201);
    expect(response.body.message).to.contain("sucesso");
    expect(response.body._id).to.be.a("string").and.not.be.empty;
  });
});

Then("the product response should return the registered product", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.nome).to.eq(productPayload.nome);
    expect(response.body.preco).to.eq(productPayload.preco);
    expect(response.body.descricao).to.eq(productPayload.descricao);
    expect(response.body.quantidade).to.eq(productPayload.quantidade);
    expect(response.body._id).to.eq(productId);
  });
});

Then("the response should confirm the product was updated", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.message).to.contain("sucesso");
  });
});

Then("the product API should return the updated product", () => {
  productsApi.getById(productId).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.nome).to.eq(updatedProductPayload.nome);
    expect(response.body.preco).to.eq(updatedProductPayload.preco);
    expect(response.body.descricao).to.eq(updatedProductPayload.descricao);
    expect(response.body.quantidade).to.eq(updatedProductPayload.quantidade);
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

function updateProductWithRetry(productIdToUpdate, product, token, attempt = 1) {
  return productsApi.update(productIdToUpdate, product, token).then((response) => {
    if ([401, 503].includes(response.status) && attempt < 10) {
      cy.wait(1500);
      return refreshAdminToken().then(() =>
        updateProductWithRetry(productIdToUpdate, product, adminToken, attempt + 1),
      );
    }

    return cy.wrap(response, { log: false });
  });
}

function refreshAdminToken() {
  return loginWithRetry(adminUser).then((response) => {
    adminToken = response.body.authorization;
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
