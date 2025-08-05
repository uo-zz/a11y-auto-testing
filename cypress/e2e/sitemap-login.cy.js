/**
 * This file will auto-test all URLs included in the sitemap.xml as a login user.
 */
import 'cypress-each'

/// <reference types="cypress" />

describe('As a login user', () => {
  const urls = Cypress.env('sitemapUrls').map((fullUrl) => {
    const parsedUrl = new URL(fullUrl)
    return parsedUrl.pathname
  });
  expect(urls).to.be.an('array');
  expect(urls.length).to.be.greaterThan(0);

  beforeEach(() => {
    // Load user credentials from fixture
    cy.fixture('users').then((users) => {
      // Assuming you're using the first user in the fixture for the login.
      const user = users[0];
      cy.keepLoginSession(user.username, user.password, '/user/login');
    });
  });

  it.each(urls)('Page "%s" should be accessible.', (url) => {
    cy.visit(url);
    cy.runAccessibilityAudit();
  })
});
