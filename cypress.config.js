const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
        baseUrl: 'https://example.com', // Replace with your site URL
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
