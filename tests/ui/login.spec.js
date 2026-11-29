const { test, expect } = require('../../fixtures/uiTest');
const { readJson } = require('../../utils/dataReader');
const { getCredentials, loginAsValidUser, logout } = require('../../core/commonActions');

const data = readJson('ui/login.json');

test.describe('Login & Logout', () => {
  // HOOK: runs before every test in this describe block
  test.beforeEach(async ({ loginPage, log }) => {
    log.info('Opening login page');
    await loginPage.open();
  });

  // HOOK: runs after every test in this describe block
  test.afterEach(async ({ page, log }) => {
    log.info(`Finished on URL: ${page.url()}`);
  });

  test('TC_LOGIN_01 valid user can log in', async ({ loginPage, searchHotelPage, page }) => {
    const { username, password } = getCredentials();
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/SearchHotel\.php/);
    await expect(searchHotelPage.welcome).toHaveValue(new RegExp(username, 'i'));
  });

  // DATA-DRIVEN: one test is generated per entry in data/ui/login.json
  for (const scenario of data.negativeScenarios) {
    test(`${scenario.id} ${scenario.title}`, async ({ loginPage, page }) => {
      await loginPage.login(scenario.username, scenario.password);
      await expect(page).not.toHaveURL(/SearchHotel\.php/);
      await expect(loginPage.loginButton).toBeVisible();
      if (scenario.checkError) {
        await expect(loginPage.error).toContainText(data.expectedError);
      }
    });
  }

  test('TC_LOGIN_05 logged-in user can log out', async ({ page, loginPage }) => {
    await loginAsValidUser(page);
    await logout(page);
    await page.locator('a[href="index.php"]').click();
    await expect(loginPage.loginButton).toBeVisible();
  });
});
