const BasePage = require("./base.page");
const { routes } = require("../data/constants/routes");

class AdminProductsPage extends BasePage {
  visitCreate() {
    super.visit(routes.frontend.adminCreateProduct);
  }

  nameInput() {
    return this.getByTestId("nome");
  }

  priceInput() {
    return this.getByTestId("preco");
  }

  descriptionInput() {
    return this.getByTestId("descricao");
  }

  quantityInput() {
    return this.getByTestId("quantity");
  }

  imageInput() {
    return this.getByTestId("imagem");
  }

  submitButton() {
    return this.getByTestId("cadastarProdutos");
  }

  createProduct(product) {
    this.nameInput().clear().type(product.name).should("have.value", product.name);
    this.priceInput().clear().type(String(product.price)).should("have.value", String(product.price));
    this.descriptionInput()
      .clear()
      .type(product.description)
      .should("have.value", product.description);
    this.quantityInput()
      .clear()
      .type(String(product.quantity))
      .should("have.value", String(product.quantity));
    this.imageInput().selectFile(product.imagePath);
    this.submitButton().click();
  }

  shouldBeOnList() {
    cy.location("pathname", { timeout: 10000 }).should("eq", routes.frontend.adminProducts);
    cy.contains("h1", "Lista dos Produtos").should("be.visible");
  }

  rowByProductName(name) {
    return cy.contains("tbody tr", name);
  }

  shouldShowProduct(product) {
    this.shouldBeOnList();
    this.rowByProductName(product.name).within(() => {
      cy.contains(product.name).should("be.visible");
      cy.contains(String(product.price)).should("be.visible");
      cy.contains(product.description).should("be.visible");
      cy.contains(String(product.quantity)).should("be.visible");
      cy.contains(product.imageName).should("be.visible");
    });
  }
}

module.exports = new AdminProductsPage();
