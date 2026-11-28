const { expect } = require('@playwright/test');

/*
 * Wait strategy
 *  - IMPLICIT: Playwright auto-waits for actionability on every click/fill and
 *    uses actionTimeout / navigationTimeout from playwright.config.js.
 *  - EXPLICIT: the helpers below, for conditions auto-wait cannot cover.
 */

const waitForVisible = (locator, timeout = 10_000) => locator.waitFor({ state: 'visible', timeout });
const waitForHidden = (locator, timeout = 10_000) => locator.waitFor({ state: 'hidden', timeout });
const waitForUrl = (page, urlOrRegex, timeout = 10_000) => page.waitForURL(urlOrRegex, { timeout });
const waitForNetworkIdle = (page, timeout = 15_000) => page.waitForLoadState('networkidle', { timeout });

/** Runs `action` and waits for a response whose URL contains `urlPart`. */
async function waitForResponseAfter(page, urlPart, action, timeout = 15_000) {
  const [response] = await Promise.all([
    page.waitForResponse((r) => r.url().includes(urlPart), { timeout }),
    action(),
  ]);
  return response;
}

/** Polls an async condition until it returns a truthy value. */
const waitForCondition = (conditionFn, message = 'condition', timeout = 10_000) =>
  expect.poll(conditionFn, { message: `Timed out waiting for ${message}`, timeout }).toBeTruthy();

module.exports = { waitForVisible, waitForHidden, waitForUrl, waitForNetworkIdle, waitForResponseAfter, waitForCondition };
