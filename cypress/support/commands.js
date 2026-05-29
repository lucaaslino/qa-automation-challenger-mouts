Cypress.Commands.add("apiRequest", (method, endpoint, options = {}) => {
  const baseUrl = Cypress.env("apiBaseUrl");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  return cy.request({
    method,
    url: `${baseUrl}${path}`,
    failOnStatusCode: false,
    ...options,
  });
});

Cypress.Commands.add("createUserByApi", (user) => {
  return cy.apiRequest("POST", "/usuarios", {
    body: {
      nome: user.name,
      email: user.email,
      password: user.password,
      administrador: String(user.isAdmin),
    },
  });
});

Cypress.Commands.add("loginByApi", (user) => {
  return cy.apiRequest("POST", "/login", {
    body: {
      email: user.email,
      password: user.password,
    },
  });
});

Cypress.Commands.add("startFrontendSession", (user, path = "/home") => {
  cy.createUserByApi(user).its("status").should("eq", 201);

  loginByApiWithRetry(user).then((response) => {
    cy.visit(path, {
      onBeforeLoad(win) {
        win.localStorage.clear();
        win.localStorage.setItem("serverest/userToken", response.body.authorization);
        win.localStorage.setItem("serverest/userEmail", user.email);
        win.localStorage.setItem("serverest/userPassword", user.password);
        win.localStorage.setItem("serverest/userNome", user.name);
      },
    });
  });
});

function loginByApiWithRetry(user, attempt = 1) {
  return cy.loginByApi(user).then((response) => {
    if (response.status !== 200 && attempt < 5) {
      cy.wait(1000);
      return loginByApiWithRetry(user, attempt + 1);
    }

    expect(response.status).to.eq(200);
    return cy.wrap(response, { log: false });
  });
}
