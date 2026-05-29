const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class AdminUsersPage extends BasePage {
  visitCreate() {
    super.visit(routes.frontend.adminCreateUser);
  }

  nameInput() {
    return this.getByTestId("nome");
  }

  emailInput() {
    return this.getByTestId("email");
  }

  passwordInput() {
    return this.getByTestId("password");
  }

  administratorCheckbox() {
    return this.getByTestId("checkbox");
  }

  submitButton() {
    return this.getByTestId("cadastrarUsuario");
  }

  createUser(user) {
    this.nameInput().clear().type(user.name).should("have.value", user.name);
    this.emailInput().clear().type(user.email).should("have.value", user.email);
    this.passwordInput().clear().type(user.password, { log: false }).should("have.value", user.password);

    if (user.isAdmin) {
      this.administratorCheckbox().check({ force: true }).should("be.checked");
    }

    this.submitButton().click();
  }

  shouldBeOnList() {
    cy.location("pathname", { timeout: 10000 }).should("eq", routes.frontend.adminUsers);
    cy.contains("h1", "Lista dos usuários").should("be.visible");
  }

  rowByEmail(email) {
    return cy.contains("tbody tr", email);
  }

  shouldShowUser(user) {
    this.shouldBeOnList();
    this.rowByEmail(user.email).within(() => {
      cy.contains(user.name).should("be.visible");
      cy.contains(user.email).should("be.visible");
      cy.contains(user.password).should("be.visible");
      cy.contains(String(user.isAdmin)).should("be.visible");
    });
  }
}

module.exports = new AdminUsersPage();
