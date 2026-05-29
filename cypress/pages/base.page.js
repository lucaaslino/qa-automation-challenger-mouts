class BasePage {
  visit(path = "/") {
    cy.visit(path);
  }

  getByTestId(testId) {
    return cy.get(`[data-testid="${testId}"]`);
  }

  getByTestIdAny(...testIds) {
    const selector = testIds.map((testId) => `[data-testid="${testId}"]`).join(", ");
    return cy.get(selector);
  }

  containsText(text) {
    return cy.contains(text);
  }
}

module.exports = BasePage;
