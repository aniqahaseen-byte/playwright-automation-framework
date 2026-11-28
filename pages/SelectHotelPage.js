const { BasePage } = require('./BasePage');

class SelectHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstRadio = page.locator('#radiobutton_0');
    this.hotelName = page.locator('#hotel_name_0');
    this.continueButton = page.locator('#continue');
    this.error = page.locator('#radiobutton_span');
  }

  selectFirstHotel() { return this.firstRadio.check(); }
  continue() { return this.click(this.continueButton); }
}

module.exports = { SelectHotelPage };
