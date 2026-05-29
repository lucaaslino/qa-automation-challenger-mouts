const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const authApi = require("../../../services/auth.api");
const usersApi = require("../../../services/users.api");
const { buildUser } = require("../../../data/builders/user.builder");

let userPayload;
let updatedUserPayload;
let userId;

Given("a new customer user payload is ready", () => {
  userPayload = buildUser();
});

Given("a registered customer user is available", () => {
  userPayload = buildUser();

  usersApi.create(userPayload).then((response) => {
    expect(response.status).to.eq(201);
    userId = response.body._id;
  });
});

Given("updated customer user data is ready", () => {
  updatedUserPayload = buildUser({
    nome: "Updated Customer",
  });
});

When("the user is created through the API", () => {
  usersApi.create(userPayload).as("apiResponse");
});

When("the user logs in through the API", () => {
  loginWithRetry(userPayload).as("apiResponse");
});

When("the user is updated through the API", () => {
  usersApi.update(userId, updatedUserPayload).as("apiResponse");
});

Then("the response should contain the created user id", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(201);
    expect(response.body.message).to.contain("sucesso");
    expect(response.body._id).to.be.a("string").and.not.be.empty;
  });
});

Then("the response should contain an authorization token", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.message).to.eq("Login realizado com sucesso");
    expect(response.body.authorization).to.match(/^Bearer\s.+/);
  });
});

Then("the response should confirm the user was updated", () => {
  cy.get("@apiResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.message).to.contain("sucesso");
  });
});

Then("the user API should return the updated data", () => {
  usersApi.getById(userId).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.nome).to.eq(updatedUserPayload.nome);
    expect(response.body.email).to.eq(updatedUserPayload.email);
    expect(response.body.password).to.eq(updatedUserPayload.password);
    expect(response.body.administrador).to.eq(updatedUserPayload.administrador);
  });
});

function loginWithRetry(user, attempt = 1) {
  return authApi.login({
    email: user.email,
    password: user.password,
  }).then((response) => {
    if (response.status !== 200 && attempt < 5) {
      cy.wait(1000);
      return loginWithRetry(user, attempt + 1);
    }

    return cy.wrap(response, { log: false });
  });
}
