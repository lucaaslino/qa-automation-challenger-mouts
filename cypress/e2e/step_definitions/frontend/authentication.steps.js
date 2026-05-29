const { Before, Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const adminPage = require("../../../pages/admin.page");
const catalogPage = require("../../../pages/catalog.page");
const loginPage = require("../../../pages/login.page");
const signupPage = require("../../../pages/signup.page");
const { buildUserCredentials } = require("../../../support/dataGenerator");

let currentUser;

Before(() => {
  currentUser = null;
});

Given("a new customer account is ready", () => {
  currentUser = buildUserCredentials({ role: "customer" });
});

Given("a new administrator account is ready", () => {
  currentUser = buildUserCredentials({
    role: "administrator",
    isAdmin: true,
  });
});

When("the customer account is created from the signup page", () => {
  createAccountFromSignupPage();
});

When("the administrator account is created from the signup page", () => {
  createAccountFromSignupPage();
});

When("the customer signs in with the created credentials", () => {
  signInWithCreatedCredentials();
});

When("the administrator signs in with the created credentials", () => {
  signInWithCreatedCredentials();
});

Then("the catalog page should be displayed", () => {
  catalogPage.shouldBeDisplayed();
});

Then("the admin dashboard should be displayed", () => {
  adminPage.shouldBeDisplayed();
});

function createAccountFromSignupPage() {
  cy.intercept("POST", "**/usuarios").as("createUser");

  signupPage.visit();
  signupPage.submitUser(currentUser);
  cy.wait("@createUser").then(({ request, response }) => {
    expect(response.statusCode).to.eq(201);
    expect(request.body.email).to.eq(currentUser.email);
    expect(request.body.password).to.eq(currentUser.password);
    expect(request.body.administrador).to.eq(String(currentUser.isAdmin));
  });
  signupPage.successMessage().should("be.visible");
  waitForCreatedUser();
  cy.reload();
}

function signInWithCreatedCredentials() {
  cy.intercept("POST", "**/login").as("login");

  cy.clearCookies();
  cy.clearLocalStorage();

  loginPage.visit();
  loginPage.loginAs(currentUser);
  cy.wait("@login").its("response.statusCode").should("eq", 200);
}

function waitForCreatedUser(attempt = 1) {
  cy.apiRequest("GET", `/usuarios?email=${encodeURIComponent(currentUser.email)}`).then(
    (response) => {
      const [user] = response.body.usuarios;

      if (!user && attempt < 5) {
        cy.wait(1000);
        waitForCreatedUser(attempt + 1);
        return;
      }

      expect(response.status).to.eq(200);
      expect(response.body.quantidade).to.eq(1);
      expect(user.email).to.eq(currentUser.email);
      expect(user.password).to.eq(currentUser.password);
      expect(user.administrador).to.eq(String(currentUser.isAdmin));
    },
  );
}
