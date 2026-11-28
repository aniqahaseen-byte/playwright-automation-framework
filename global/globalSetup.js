const fs = require('fs');
const path = require('path');
const env = require('../config/env');

/** Runs ONCE before the whole test run: clean folders + write Allure environment info. */
module.exports = async () => {
  const root = path.resolve(__dirname, '..');
  for (const dir of ['allure-results', 'screenshots', 'logs']) {
    fs.rmSync(path.join(root, dir), { recursive: true, force: true });
    fs.mkdirSync(path.join(root, dir), { recursive: true });
  }
  fs.writeFileSync(
    path.join(root, 'allure-results', 'environment.properties'),
    [`UI_BASE_URL=${env.baseUrl}`, `API_BASE_URL=${env.apiBaseUrl}`, `NODE_VERSION=${process.version}`, `CI=${!!process.env.CI}`].join('\n')
  );
  console.log('[globalSetup] workspace cleaned, environment info written');
};
