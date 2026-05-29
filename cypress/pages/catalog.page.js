const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class CatalogPage extends BasePage {
  visit() {
    super.visit(routes.frontend.catalog);
  }

  searchInput() {
    return this.getByTestIdAny("pesquisar", "search");
  }

  searchButton() {
    return this.getByTestIdAny("botaoPesquisar", "search-button");
  }

  productCards() {
    return cy.get(".card");
  }

  addToCartButtons() {
    return cy.get("[data-testid='adicionarNaLista']");
  }

  shoppingListLink() {
    return this.getByTestId("lista-de-compras");
  }

  search(productName) {
    this.searchInput().clear().type(productName);
    this.searchButton().click();
  }

  addFirstProductToCart() {
    this.addToCartButtons().first().click();
  }

  shouldBeDisplayed() {
    cy.location("pathname", { timeout: 10000 }).should("eq", routes.frontend.catalog);
    this.searchInput().should("be.visible");
    this.shoppingListLink().should("be.visible");
  }

  shouldShowMatchingProducts(searchTerm) {
    this.productCards().should("have.length.greaterThan", 0);
    this.productCards().each(($card) => {
      expect($card.text().toLowerCase()).to.include(searchTerm.toLowerCase());
    });
  }

  shouldShowNoProductsMessage() {
    cy.contains("Nenhum produto foi encontrado").should("be.visible");
  }

  productCardByName(productName) {
    return cy.contains(".card", productName);
  }

  openProductDetails(productName) {
    this.productCardByName(productName).within(() => {
      cy.get("[data-testid='product-detail-link']").contains("Detalhes").click();
    });
  }

  addProductToList(productName) {
    this.productCardByName(productName).within(() => {
      cy.get("[data-testid='adicionarNaLista']").click();
    });
  }
}

module.exports = new CatalogPage();
