const { LoginPage } = require('../pages/LoginPage');
const { SearchHotelPage } = require('../pages/SearchHotelPage');
const { expect } = require('@playwright/test');
const { waitForUrl } = require('../utils/waitUtils');
const { takeScreenshot } = require('../utils/screenshotUtils');
const env = require('../config/env');

/** Credentials come from environment variables (ADACTIN_USER / ADACTIN_PASS). */
function getCredentials() {
  const { username, password } = env.credentials;
  if (!username || !password) {
    throw new Error('Set ADACTIN_USER and ADACTIN_PASS (register a free account on the Adactin site first).');
  }
  return { username, password };
}

/** Login / Logout */
async function login(page, username, password) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(username, password);
}

async function loginAsValidUser(page) {
  const { username, password } = getCredentials();
  await login(page, username, password);
  await waitForUrl(page, /SearchHotel\.php/);
}

async function logout(page) {
  await new SearchHotelPage(page).logout();
  await expect(page).toHaveURL(/Logout\.php/);
}

/** Navigation (relative to baseURL) */
async function navigateTo(page, path) {
  await page.goto(path);
}

/** Alerts / popups: accepts (or dismisses) the next JS dialog and returns its message. */
function handleNextDialog(page, { accept = true, promptText } = {}) {
  return new Promise((resolve) => {
    page.once('dialog', async (dialog) => {
      const message = dialog.message();
      accept ? await dialog.accept(promptText) : await dialog.dismiss();
      resolve(message);
    });
  });
}

module.exports = { getCredentials, login, loginAsValidUser, logout, navigateTo, handleNextDialog, takeScreenshot };
