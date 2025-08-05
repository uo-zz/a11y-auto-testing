const { defineConfig } = require("cypress");
const X2JS = require('x2js');

// Read sitemap.xml
async function getSiteMap(config) {
  const got = await import('got');
  const sitemapUrl = `${config.baseUrl}/sitemap.xml`;

  try {
    const xml = await got.default(sitemapUrl).text();
    const json = new X2JS().xml2js(xml);
    const urlList = json.urlset.url.map((url) => url.loc);
    return urlList;
  } catch (error) {
    console.error('Error getting the sitemap.xml file.', error);
  }
}

module.exports = defineConfig({
  video: true,
  videosFolder: 'cypress/results/videos',
  screenshotsFolder: 'cypress/results/screenshots',
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: "cypress/results",
    charts: true,
    reportPageTitle: 'Auto-testing Report',
    embeddedScreenshots: true,
    videoOnFailOnly: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  e2e: {
    async setupNodeEvents(on, config) {
      // add reporter support
      require('cypress-mochawesome-reporter/plugin')(on);
      // implement node event listeners here
      const urls = await getSiteMap(config);
      config.env.sitemapUrls = urls;
      return config;
    },
    baseUrl: 'https://software.uoregon.edu',
  },
});
