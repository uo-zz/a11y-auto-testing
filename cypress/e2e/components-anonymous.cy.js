/**
 * These test specs belows should cover all paths/pages which are not covered
 * by the sitemap.xml under an anonymous user.
 */

/// <reference types="cypress" />

describe('As an anonymous user', () => {
  // Path created by custom module
  it('Software Center should be accessible', () => {
    cy.visit('https://software.uoregon.edu/software-center');
    cy.runAccessibilityAudit();
  });
});
