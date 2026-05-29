function sanitizeFileName(value) {
  return value
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

afterEach(function () {
  const test = this.currentTest;

  if (test?.state !== "passed") {
    return;
  }

  const titlePath = Cypress.currentTest?.titlePath || [test.fullTitle()];
  const screenshotName = sanitizeFileName(titlePath.join(" -- "));

  cy.screenshot(`passed/${screenshotName}`, {
    capture: "runner",
  });
});
