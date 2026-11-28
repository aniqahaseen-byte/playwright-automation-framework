const { BasePage } = require('./BasePage');

class BookHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstName = page.locator('#first_name');
    this.lastName = page.locator('#last_name');
    this.address = page.locator('#address');
    this.cardNumber = page.locator('#cc_num');
    this.cardType = page.locator('#cc_type');
    this.expiryMonth = page.locator('#cc_exp_month');
    this.expiryYear = page.locator('#cc_exp_year');
    this.cvv = page.locator('#cc_cvv');
    this.bookNow = page.locator('#book_now');
    this.firstNameError = page.locator('#first_name_span');
  }

  async fillDetails({ firstName, lastName, address, cardNumber, cardType, expiryMonth, cvv }) {
    await this.fill(this.firstName, firstName);
    await this.fill(this.lastName, lastName);
    await this.fill(this.address, address);
    await this.fill(this.cardNumber, cardNumber);
    await this.selectOption(this.cardType, cardType);
    await this.selectOption(this.expiryMonth, expiryMonth);
    // pick the last available expiry year so the card is always valid
    const count = await this.expiryYear.locator('option').count();
    await this.expiryYear.selectOption({ index: count - 1 });
    await this.fill(this.cvv, cvv);
  }

  submit() { return this.click(this.bookNow); }
}

module.exports = { BookHotelPage };
