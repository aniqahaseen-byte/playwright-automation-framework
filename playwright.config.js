// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const env = require('./config/env');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,

  // Global hooks (run once per test run)
  globalSetup: require.resolve('./global/globalSetup'),
  globalTeardown: require.resolve('./global/globalTeardown'),

  // UI + API results go into the SAME reports
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDirectory: 'allure-results', detail: true }],
  ],

  use: {
    headless: env.headless,
    actionTimeout: 10_000,   // implicit wait for every action
    navigationTimeout: 20_000,
    screenshot: 'off',       // screenshots on failure are taken by our own hook (utils/screenshotUtils.js)
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'ui-chromium',
      testMatch: 'ui/**/*.spec.js',
      use: { ...devices['Desktop Chrome'], baseURL: env.baseUrl },
    },
    {
      name: 'api',
      testMatch: 'api/**/*.spec.js',
      use: { baseURL: env.apiBaseUrl },
    },
  ],
});
