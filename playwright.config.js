// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  timeout: 60000,

  fullyParallel: false,

  workers: 1,

  reporter: 'html',

  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});