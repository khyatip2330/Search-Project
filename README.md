# Search Project
 
## Overview
This is playwright tests. It involves test cases and assertions for selecting a restaurant using search capability.
 
## Prerequisites
You will need the following things properly installed on your computer.
* [Git](https://git-scm.com/)
* [nodejs](https://nodejs.org/en/download)
* [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
* [nvm] (https://github.com/coreybutler/nvm-windows/releases)

## Project Structure

```
├── env/
│   ├── .env                # Environment file 
├── tests/                  # End-to-end test files (*.spec.js)
│   ├── test.search.spec.js
├── page-objects/           # Page Object Models (POMs)
│   ├── search.js
├── playwright.config.js    # Playwright configuration file
├── package.json            # Project dependencies and scripts
└── README.md               # Documentation
```

## Installation steps
* Go to project root directory
* `npm i` to setup and install package from package.json

## Implementation
* Page Object Model is used as it is effecient and maintainable. 
* Fixtures are used in order to reuse code
* Restaurant Search test cases is added
* BASE URL picked up from environment variables (.env file). 
* Enabled parallel test case exceution 

## Improvements based on project
* We can use Azure Key Vault for credentials
* Include categorized tags such as Smoke, Regression
* Add a global setup file if required

## Test execution
* `npx playwright test` to run tests in headless mode
* `npx playwright test --ui` to run tests on UI mode
* `npx playwright test show-report` to view report in html format

## Test reports
Test execution reports are found under playwright-report folder.