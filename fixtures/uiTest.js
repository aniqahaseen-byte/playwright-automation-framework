const base = require('@playwright/test');
const { createLogger } = require('../utils/logger');
const { takeScreenshot } = require('../utils/screenshotUtils');
const { LoginPage } = require('../pages/LoginPage');
const { SearchHotelPage } = require('../pages/SearchHotelPage');
const { SelectHotelPage } = require('../pages/SelectHotelPage');
const { BookHotelPage } = require('../pages/BookHotelPage');
const { BookingConfirmationPage } = require('../pages/BookingConfirmationPage');

/**
 * UI test with built-in setup/teardown:
 *  - `log`        : per-test logger, attached to the report at the end
 *  - `lifecycle`  : AUTO fixture -> screenshot on failure (runs after every test)
 *  - page objects : created per test and injected into the test
 * Browser launch/close is handled by Playwright's `page` fixture.
 */
exports.test = base.test.extend({
  log: async ({}, use, testInfo) => {
    const log = createLogger(testInfo.titlePath.slice(1).join(' > '));
    log.info('TEST START');
    await use(log);
    log.info(`TEST END status=${testInfo.status} duration=${testInfo.duration}ms`);
    await testInfo.attach('execution-log', { body: log.dump(), contentType: 'text/plain' });
  },

  lifecycle: [
    async ({ page, log }, use, testInfo) => {
      await use();
      if (testInfo.status !== testInfo.expectedStatus) {
        log.error('Test failed - capturing screenshot');
        await takeScreenshot(page, testInfo, 'failure');
      }
    },
    { auto: true },
  ],

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  searchHotelPage: async ({ page }, use) => use(new SearchHotelPage(page)),
  selectHotelPage: async ({ page }, use) => use(new SelectHotelPage(page)),
  bookHotelPage: async ({ page }, use) => use(new BookHotelPage(page)),
  confirmationPage: async ({ page }, use) => use(new BookingConfirmationPage(page)),
});

exports.expect = base.expect;
