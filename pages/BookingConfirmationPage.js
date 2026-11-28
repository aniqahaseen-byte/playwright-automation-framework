const { BasePage } = require('./BasePage');

class BookingConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
    this.orderNumber = page.locator('#order_no');
    this.myItineraryButton = page.locator('#my_itinerary');
    this.newSearchButton = page.locator('#search_hotel');
  }
}

module.exports = { BookingConfirmationPage };
