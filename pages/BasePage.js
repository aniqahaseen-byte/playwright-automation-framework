const { waitForVisible } = require('../utils/waitUtils');

/** Parent of all page objects: shared, reusable low-level actions. */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') { await this.page.goto(path); }
  async click(locator) { await locator.click(); }
  async fill(locator, value) { await locator.fill(value); }
  async getText(locator) { await waitForVisible(locator); return (await locator.innerText()).trim(); }
  async isVisible(locator) { return locator.isVisible(); }
  async selectOption(locator, value) { await locator.selectOption(value); }
}

module.exports = { BasePage };
