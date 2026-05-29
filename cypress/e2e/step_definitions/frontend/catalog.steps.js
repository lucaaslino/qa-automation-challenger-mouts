const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const catalogPage = require("../../../pages/catalog.page");
const productDetailsPage = require("../../../pages/productDetails.page");
const { findKnownProduct } = require("../../../data/constants/products");

let selectedProduct;

Given("the {string} product exists", (productName) => {
  selectedProduct = findKnownProduct(productName);
  expect(selectedProduct).to.exist;
});

When("the customer searches for {string}", (productName) => {
  catalogPage.shouldBeDisplayed();
  catalogPage.search(productName);
});

When("the customer opens the product details", () => {
  catalogPage.shouldBeDisplayed();
  catalogPage.search(selectedProduct.nome);
  catalogPage.openProductDetails(selectedProduct.nome);
});

Then("the catalog should show products matching {string}", (productName) => {
  catalogPage.shouldShowMatchingProducts(productName);
});

Then("no products should be displayed in the catalog", () => {
  catalogPage.shouldShowNoProductsMessage();
});

Then("the product detail page should show the selected product information", () => {
  productDetailsPage.shouldShowProduct(selectedProduct);
});
