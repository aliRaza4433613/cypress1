const { defineConfig } = require("cypress");

module.exports = defineConfig({

  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
  reportDir: 'cypress/reports',
  charts: true,
  reportPageTitle: 'Cypress Report',
  embeddedScreenshots: true,
  inlineAssets: true,
},

  e2e: {

    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },

    env: {
      URL: 'https://www.saucedemo.com/'
    }
    

  }

});