/**
 * This file will auto-test all URLs included in the sitemap.xml as an anonymous user.
 */
import 'cypress-each'

/// <reference types="cypress" />

describe('As an anonymous user', () => {
  const urls = Cypress.env('sitemapUrls').map((fullUrl) => {
    const parsedUrl = new URL(fullUrl)
    return parsedUrl.pathname
  });
  expect(urls).to.be.an('array');
  expect(urls.length).to.be.greaterThan(0);

  it.each(urls)('Page "%s" should be accessible.', (url) => {
    cy.visit(url);
    cy.runAccessibilityAudit();
  })
});
