const { BasePage } = require('./BasePage');

class SearchHotelPage extends BasePage {
  constructor(page) {
    super(page);
    this.welcome = page.locator('#username_show');
    this.location = page.locator('#location');
    this.hotels = page.locator('#hotels');
    this.roomType = page.locator('#room_type');
    this.roomNos = page.locator('#room_nos');
    this.checkIn = page.locator('#datepick_in');
    this.checkOut = page.locator('#datepick_out');
    this.adults = page.locator('#adult_room');
    this.children = page.locator('#child_room');
    this.searchButton = page.locator('#Submit');
    this.locationError = page.locator('#location_span');
    this.checkOutError = page.locator('#checkout_span');
    this.logoutLink = page.locator('a[href="Logout.php"]');
  }

  /** Fills the search form. Optional fields are skipped when not provided. */
  async search({ location, hotels, roomType, roomNos, checkIn, checkOut, adults, children }) {
    if (location) await this.selectOption(this.location, location);
    if (hotels) await this.selectOption(this.hotels, hotels);
    if (roomType) await this.selectOption(this.roomType, roomType);
    if (roomNos) await this.selectOption(this.roomNos, roomNos);
    if (checkIn) await this.fill(this.checkIn, checkIn);
    if (checkOut) await this.fill(this.checkOut, checkOut);
    if (adults) await this.selectOption(this.adults, adults);
    if (children) await this.selectOption(this.children, children);
    await this.click(this.searchButton);
  }

  logout() { return this.click(this.logoutLink); }
}

module.exports = { SearchHotelPage };
