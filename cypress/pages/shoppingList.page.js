const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class ShoppingListPage extends BasePage {
  visit() {
    super.visit(routes.frontend.shoppingList);
  }

  shouldBeDisplayed() {
    cy.location("pathname", { timeout: 10000 }).should("eq", routes.frontend.shoppingList);
    cy.contains("h1", "Lista de Compras").should("be.visible");
  }

  shouldShowProduct(productName) {
    this.shouldBeDisplayed();
    this.getByTestId("shopping-cart-product-name").should("contain.text", productName);
  }
}

module.exports = new ShoppingListPage();
