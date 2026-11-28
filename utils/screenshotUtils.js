const fs = require('fs');
const path = require('path');

const SHOT_DIR = path.resolve(__dirname, '..', 'screenshots');

const safeName = (s) => s.replace(/[^a-z0-9]+/gi, '_').slice(0, 80);

/**
 * Takes a full-page screenshot, saves it to /screenshots and attaches it
 * to the HTML + Allure reports.
 */
async function takeScreenshot(page, testInfo, label = 'screenshot') {
  try {
    fs.mkdirSync(SHOT_DIR, { recursive: true });
    const file = path.join(SHOT_DIR, `${safeName(testInfo.title)}_${label}_${Date.now()}.png`);
    const buffer = await page.screenshot({ path: file, fullPage: true });
    await testInfo.attach(`${label}.png`, { body: buffer, contentType: 'image/png' });
    return file;
  } catch (err) {
    // page may already be closed (e.g. after a timeout) - never fail the teardown
    return null;
  }
}

module.exports = { takeScreenshot, SHOT_DIR };
