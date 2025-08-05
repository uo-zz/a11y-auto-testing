/**
 * These test specs belows should cover all paths/pages which are not covered
 * by the sitemap.xml under a login user.
 */

/// <reference types="cypress" />

describe('As a login user', () => {
  beforeEach(() => {
    // Load user credentials from fixture
    cy.fixture('users').then((users) => {
      const user = users[0]; // Assuming you're using the first user in the fixture
      cy.keepLoginSession(user.username, user.password, '/user/login');
    });
  });

  // Path created by custom module
  it('Software Center should be accessible', () => {
    cy.visit('/software-center');
    cy.runAccessibilityAudit();
  });

  // Path created by custom module
  it('A single software download page should be accessible',  () => {
    cy.visit('/software-center/3/1/view');
    cy.runAccessibilityAudit();
  });

});