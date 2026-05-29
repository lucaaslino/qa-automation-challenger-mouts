const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class LoginPage extends BasePage {
  visit() {
    super.visit(routes.frontend.login);
  }

  emailInput() {
    return this.getByTestId("email");
  }

  passwordInput() {
    return this.getByTestIdAny("senha", "password");
  }

  submitButton() {
    return this.getByTestIdAny("entrar", "login-button");
  }

  login(email, password) {
    this.emailInput().clear().type(email).should("have.value", email);
    this.passwordInput().clear().type(password, { log: false }).should("have.value", password);
    this.submitButton().click();
  }

  loginAs(user) {
    this.login(user.email, user.password);
  }
}

module.exports = new LoginPage();
