const BasePage = require("./base.page");

class ProductDetailsPage extends BasePage {
  productName() {
    return this.getByTestId("product-detail-name");
  }

  shouldShowProduct(product) {
    cy.location("pathname", { timeout: 10000 }).should("include", "/detalhesProduto/");
    this.productName().should("contain.text", product.nome);
    cy.contains(`R$: ${product.preco}`).should("be.visible");
    cy.contains(`Quantidade: ${product.quantidade}`).should("be.visible");
    cy.contains(`Descrição: ${product.descricao}`).should("be.visible");
  }
}

module.exports = new ProductDetailsPage();
