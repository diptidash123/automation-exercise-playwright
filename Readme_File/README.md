# AutomationExercise – Playwright TypeScript Automation Framework

## Project Overview

This project is a UI and API automation framework developed using **Playwright and TypeScript** to automate the AutomationExercise web application.

The framework follows the Page Object Model (POM) design pattern and uses reusable fixtures, API services, custom assertions and external test data to improve maintainability and reusability.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- APIRequestContext
- Page Object Model (POM)
- AJV – JSON Schema Validation
- GitHub Actions
- Playwright HTML Reporter

## Key Features

- UI automation using Page Object Model.
- API automation using Playwright APIRequestContext.
- Reusable custom fixtures.
- Centralized API service layer.
- Custom assertions and utility methods.
- External JSON test data management.
- Smoke and regression test execution.
- Sequential and parallel test execution.
- Screenshots on test failure.
- Video recording on test failure.
- Playwright Trace Viewer.
- HTML test reporting.
- GitHub Actions CI workflow.

## Project Structure

```text
Automation-Exercise-Playwright-Project/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── api/
│
├── backup_standalonescripts/
│
├── config/
│
├── downloads/
│
├── fixtures/
│   └── testFixtures.ts
│
├── pages/
│   ├── AccountPage.ts
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage_Multiple.ts
│   ├── ProductsPage.ts
│   └── SignupPage.ts
│
├── playwright-report/
│   └── index.html
│
├── Readme_File/
│   └── README.md
│
├── services/
│   └── AuthAPI.ts
│
├── test_execution_pomcommands/
│   ├── testapi_executioncommands.ts
│   └── testui_executioncommands.ts
│
├── test-data/
│   ├── schemas/
│   │   └── login-response.schema.json
│   ├── payment.json
│   └── users.json
│
├── test-results/
│
├── tests/
│   ├── api/
│   │   ├── verify-delete-login-api.spec.ts
│   │   ├── verify-get-all-brands-list.spec.ts
│   │   ├── verify-get-all-products-list.spec.ts
│   │   ├── verify-invalid-login-api.spec.ts
│   │   ├── verify-login-api.spec.ts
│   │   ├── verify-post-create-register-user-account-api.spec.ts
│   │   ├── verify-post-login-without-email-parameter-api.spec.ts
│   │   ├── verify-post-search-product-without-parameter-api.spec.ts
│   │   ├── verify-post-to-all-productslist.spec.ts
│   │   ├── verify-post-to-search-product.spec.ts
│   │   └── verify-put-to-all-brands-list.spec.ts
│   │
│   └── ui/
│       ├── register-user.tc_001.spec.ts
│       ├── successful-login.tc_002.spec.ts
│       ├── verify-login-with-invalid-credentials.tc_003.spec.ts
│       ├── verify-successful-logout.tc_004.spec.ts
│       ├── verify-registration-with-existing-email.tc_005.spec.ts
│       ├── verify-product-details.tc_006.spec.ts
│       ├── verify-product-search.tc_007.spec.ts
│       ├── verify-multiple-products-in-cart.tc_008.spec.ts
│       ├── remove-product-from-cart.tc_009.spec.ts
│       ├── verify-product-quantity-in-cart.tc_010.spec.ts
│       └── verify-order-placement-and-payment.tc_011.spec.ts
│
├── upload/
│
├── utils/
│   ├── apiUtils.ts
│   ├── commonUtils.ts
│   ├── customAssertions.ts
│   ├── dateUtils.ts
│   ├── testData.ts
│   └── testDataGenerator.ts
│
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.js
├── run-all-tests.sh
└── tsconfig.json
```

## Prerequisites

Install the following before running the project:

- Node.js (LTS version)
- npm
- Visual Studio Code or another code editor
- Git

## Installation

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the project

```bash
cd automation-exercise-playwright
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Install Playwright Chromium

```bash
npx playwright install chromium
```

## Test Execution Commands

### Run all tests

```bash
npx playwright test
```

### Execute UI tests

```bash
npm run test:ui
```

### Execute API tests

```bash
npm run test:api
```

### Smoke Testing

```bash
npm run test:smoke
```

### Regression Testing

```bash
npm run test:regression
```

### Sequential Execution

```bash
npm run test:serial
```

### Parallel Execution

```bash
npm run test:parallel
```

### Run tests in headed mode

```bash
npm run test:headed
```

### TypeScript validation

```bash
npm run typecheck
```

## Test Reporting and Debugging

### Generate HTML Report

```bash
npm run test:report
```

### Open HTML Report

```bash
npm run report
```

### Execute with Trace Recording

```bash
npm run test:trace
```

The framework is configured to capture screenshots, retain videos and collect Playwright traces for failed tests.

Generated reports and test artifacts are stored in:

- `playwright-report/`
- `test-results/`

## CI/CD Integration

GitHub Actions is configured to execute Playwright tests automatically when changes are pushed to the configured branches or when pull requests are created.

The workflow installs dependencies, installs Playwright browsers, executes tests and uploads the HTML report as a build artifact.

## Design Approach

The framework follows a modular architecture:

- **Page Objects:** Maintain page locators and UI actions.
- **Fixtures:** Manage reusable test dependencies.
- **Services:** Centralize API operations.
- **Utilities:** Maintain reusable helper methods.
- **Custom Assertions:** Centralize common validations.
- **Test Data:** Separate test data from test logic.

## Application Under Test

AutomationExercise – https://automationexercise.com/

This is an independent learning and portfolio project developed to demonstrate practical Playwright UI and API automation skills.

## Verify your project locally
## Run these commands in order:
npm ci
npx playwright install chromium
npm run typecheck
npm run test:ui
npm run test:api
npm run report

## Author

QA Automation Engineer | Playwright | TypeScript | Selenium | API Testing