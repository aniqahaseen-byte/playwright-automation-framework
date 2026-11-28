const base = require('@playwright/test');
const { createLogger } = require('../utils/logger');
const { ApiClient } = require('../utils/apiClient');

/** API test: injects `apiClient` (built on Playwright's request fixture) and a per-test logger. */
exports.test = base.test.extend({
  log: async ({}, use, testInfo) => {
    const log = createLogger(testInfo.titlePath.slice(1).join(' > '));
    log.info('TEST START');
    await use(log);
    log.info(`TEST END status=${testInfo.status} duration=${testInfo.duration}ms`);
    await testInfo.attach('execution-log', { body: log.dump(), contentType: 'text/plain' });
  },
  apiClient: async ({ request, log }, use) => use(new ApiClient(request, log)),
});

exports.expect = base.expect;
