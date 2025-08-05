// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

/**
 * @description Ignore site original JS error to move on the test.
 */
Cypress.on('uncaught:exception', (err, runnable) => {
  // return false to prevent Cypress from failing the test
  return false;
});

/**
 * @description Custom command to run an accessibility audit on the page.
 * This command injects the axe-core engine and then runs the audit,
 * logging any violations to the Cypress command log and the browser console.
 * @param {object} [options] - Options to pass to the cy.checkA11y command.
 * See https://github.com/component-driven/cypress-axe for details.
 */
Cypress.Commands.add('runAccessibilityAudit', (options = {}) => {
  cy.injectAxe();
  // The first argument to checkA11y is the context (e.g., a selector), 
  // null means the entire document.
  cy.checkA11y(null, options, (violations) => {
    if (violations.length === 0) {
      cy.log('Accessibility audit passed!');
    } else {
      violations.forEach((violation) => {
        violation.nodes.forEach((node) => {
            cy.log(`DOM element: ${node.target}`);
            cy.addTestContext(`DOM Element: ${node.target}`);
        });
        cy.log(`Error: ${violation.id} - ${violation.description}`);
        cy.addTestContext(`
          Error: ${violation.id},
          Impact: ${violation.impact},
          Description: ${violation.description},
        `);
      });
    }
  });
});

/**
 * @description Custom command to log into the site and keep the session.
 * 
 * @name - user name for the site login.
 * @password - user password for the site login.
 * @loginUrl - the URL of the site login page.
 */
Cypress.Commands.add('keepLoginSession', (name, password, loginUrl) => {
  cy.session([name, password], () => {
    cy.visit(loginUrl)
    cy.get('#edit-name').type(name);
    cy.get('#edit-pass').type(password);
    cy.get('.user-login-form #edit-submit').click();
    cy.url().should('not.include', '/user/login');
  },
  {
    cacheAcrossSpecs:true
  })
});