/** Runs ONCE after the whole test run. */
module.exports = async () => {
  console.log('[globalTeardown] test run finished - generate the Allure report with: npm run allure:generate');
};
