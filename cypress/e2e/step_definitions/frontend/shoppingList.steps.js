const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const catalogPage = require("../../../pages/catalog.page");
const shoppingListPage = require("../../../pages/shoppingList.page");
const { findKnownProduct } = require("../../../data/constants/products");

let selectedProduct;

Given("the {string} product is available for the shopping list", (productName) => {
  selectedProduct = findKnownProduct(productName);
  expect(selectedProduct).to.exist;
});

When("the customer adds the selected product to the shopping list", () => {
  catalogPage.shouldBeDisplayed();
  catalogPage.search(selectedProduct.nome);
  catalogPage.addProductToList(selectedProduct.nome);
});

Then("the shopping list should show the selected product", () => {
  shoppingListPage.shouldShowProduct(selectedProduct.nome);
});
