const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class SignupPage extends BasePage {
  visit() {
    super.visit(routes.frontend.signup);
  }

  nameInput() {
    return this.getByTestIdAny("nome", "name");
  }

  emailInput() {
    return this.getByTestId("email");
  }

  passwordInput() {
    return this.getByTestIdAny("password", "senha");
  }

  administratorCheckbox() {
    return this.getByTestIdAny("checkbox", "administrador", "admin");
  }

  submitButton() {
    return this.getByTestIdAny("cadastrar", "submit");
  }

  submitUser(user) {
    this.nameInput().clear().type(user.name).should("have.value", user.name);
    this.emailInput().clear().type(user.email).should("have.value", user.email);
    this.passwordInput()
      .clear()
      .type(user.password, { log: false })
      .should("have.value", user.password);

    if (user.isAdmin) {
      this.administratorCheckbox().check({ force: true }).should("be.checked");
    }

    this.submitButton().click();
  }

  successMessage() {
    return cy.contains(".alert", "Cadastro realizado com sucesso");
  }
}

module.exports = new SignupPage();
