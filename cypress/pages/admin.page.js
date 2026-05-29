const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class AdminPage extends BasePage {
  logoutButton() {
    return this.getByTestId("logout");
  }

  usersLink() {
    return this.getByTestIdAny("listar-usuarios", "listarUsuarios");
  }

  productsLink() {
    return this.getByTestIdAny("listar-produtos", "listarProdutos");
  }

  shouldBeDisplayed() {
    cy.location("pathname", { timeout: 10000 }).should("eq", routes.frontend.adminHome);
    cy.contains("h1", "Bem Vindo").should("be.visible");
    this.logoutButton().should("be.visible");
    this.usersLink().should("be.visible");
    this.productsLink().should("be.visible");
  }

}

module.exports = new AdminPage();
