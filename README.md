# ServeRest QA Automation

Automation project for ServeRest frontend and API scenarios using Cypress, JavaScript, Gherkin, and Page Objects.

## Stack

- Cypress
- JavaScript
- Gherkin feature files
- Page Object pattern for frontend flows
- API service layer for backend flows

## Setup

```bash
npm install
```

Copy `.env.example` to `.env` if you need to override the default URLs.

## Commands

```bash
npm run cy:open
npm run cy:verify
npm run cy:run
```

`cy:run` executes the active frontend and API suites.

Passed scenarios generate screenshots under `cypress/screenshots/<feature>/passed`.

## Project Structure

```text
cypress/
  data/
    builders/
    constants/
  e2e/
    api/
    frontend/
    step_definitions/
  pages/
  services/
  support/
```

## Test Design

The current feature files contain the expected challenge coverage:

- Frontend authentication, admin user/product management, catalog search, product details, and shopping list flows
- API user, login, product, and cart flows
