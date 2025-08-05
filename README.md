# Accessibility Issues = Bugs
---
# Accessibility Auto Testing

This auto-testing solution is based on the combo of Cypress and AXE-Core.
 - [Cypress](https://www.cypress.io/)
 - [AXE-Core](https://github.com/dequelabs/axe-core)

## Requirements
 - You need to install [Node.js](https://nodejs.org/) on your local machine.

## Installation
 - Clone the repo to your local machine.
 - Navigate into the repo directory, then run command `npm install`.
## Run Testing
 - Before running any test, please change the **`baseUrl`** in the file `cypress.config.js`.
 - Provide a username and password in the file `/fixtures/users.json`. You need to create this user as a **Drupal local** account in your target Drupal site.
### UI Mode
 - Navigate into the repo directory and run the command `npx cypress open`.
 - Select **E2E Testing** in the window pops up.
 - Then select the web browser you want to run your tests.

All accessibility issues will be listed on the left sidebar of your web browser. 

### Report Mode
 - Navigate into the repo directory and run the command `npx cypress run`.

The final results will be generated in three types of report. 
 - Video report stays in the directory `/results/videos`.
 - Screenshot report stays in the directory `/results/screenshots`.
 - Html report stays in the location `/results/index.html`.

## Configurations
### package.json
This file contains all required modules to run the auto-testing. 
### cypress.config.js
This file contains several settings before each test gets kick-started.
- An async function `getSiteMap()` will fetch your `sitemap.xml` file from its URL before all tests get started.
- `module.exports` creates all project environment variables. You can adjust them per your needs. Such as enable/disable video report, change to another reporter, etc. 
### commands.js
Locates at `/support`. This file houses all custom commands globally used in the project.
 - `runAccessibilityAudit()` provides an integration to run the accessibility check.
 - `keepLoginSession()` provides a session control for all tests. It reads username and password from `/fixtures/users.json`, then fills into the login page.

## Test Specs
All test specs file should be put in the directory `/e2e`. This repo prepares several templates to help you get your auto-testing started.
 - `sitemap-anonymous.cy.js` file will auto-test all URLs included in the `sitemap.xml` as an **anonymous** user.
 - `sitemap-login.cy.js`file will auto-test all URLs included in the `sitemap.xml` as a **login** user.
 - `components-anonymous.cy.js` file will cover all paths/pages which are not covered by the `sitemap.xml` as an **anonymous** user.
 - `components-login.cy.js` file will cover all paths/pages which are not covered by the `sitemap.xml` as a **login** user.

You can either edit those files above to auto-test your sites or continue add more spec files as needed.

## Pipeline Build
Since we already have **DubBot** monitoring our public sites, we will not re-invent the wheels to build up a pipeline in Jenkins server. But we still provide an incomplete `Jenkinsfile` for your further development.


## Bugs
 - `8/5/2025` The report has a bug referencing videos from wrong path. A bug report has been requested here: `https://github.com/LironEr/cypress-mochawesome-reporter/issues/226`. We'll wait for the author to fix it.