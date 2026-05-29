const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const adminProductsPage = require("../../../pages/adminProducts.page");
const adminUsersPage = require("../../../pages/adminUsers.page");
const { buildMattressProduct } = require("../../../data/builders/product.builder");
const { buildUserCredentials } = require("../../../support/dataGenerator");

let customerProfile;
let mattressProduct;

Given("a new customer profile is ready for admin registration", () => {
  customerProfile = buildUserCredentials();
});

When("the administrator creates the customer profile", () => {
  cy.intercept("POST", "**/usuarios").as("createUser");

  adminUsersPage.visitCreate();
  adminUsersPage.createUser(customerProfile);

  cy.wait("@createUser").then(({ request, response }) => {
    expect(response.statusCode).to.eq(201);
    expect(request.body.nome).to.eq(customerProfile.name);
    expect(request.body.email).to.eq(customerProfile.email);
    expect(request.body.password).to.eq(customerProfile.password);
    expect(request.body.administrador).to.eq("false");
  });
});

Then("the user list should show the created customer profile", () => {
  adminUsersPage.shouldShowUser(customerProfile);
});

Given("a new mattress product is ready for registration", () => {
  mattressProduct = buildMattressProduct();
});

When("the administrator creates the mattress product", () => {
  cy.intercept("POST", "**/produtos").as("createProduct");

  adminProductsPage.visitCreate();
  adminProductsPage.createProduct(mattressProduct);

  cy.wait("@createProduct").then(({ request, response }) => {
    expect(response.statusCode).to.eq(201);
    expect(request.body.nome).to.eq(mattressProduct.name);
    expect(String(request.body.preco)).to.eq(String(mattressProduct.price));
    expect(request.body.descricao).to.eq(mattressProduct.description);
    expect(String(request.body.quantidade)).to.eq(String(mattressProduct.quantity));
    expect(request.body.imagem).to.contain(mattressProduct.imageName);
  });
});

Then("the product list should show the created mattress product", () => {
  adminProductsPage.shouldShowProduct(mattressProduct);
});
