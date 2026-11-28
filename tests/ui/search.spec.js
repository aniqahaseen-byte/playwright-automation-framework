const { test, expect } = require('../../fixtures/uiTest');
const { readJson } = require('../../utils/dataReader');
const { futureDate } = require('../../utils/dateUtils');
const { loginAsValidUser } = require('../../core/commonActions');

const data = readJson('ui/booking.json');
const validSearch = {
  ...data.search,
  checkIn: futureDate(data.search.checkInInDays),
  checkOut: futureDate(data.search.checkOutInDays),
};

test.describe('Search Hotel', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsValidUser(page);
  });

  test('TC_SRCH_01 search with valid details shows hotel results', async ({ searchHotelPage, selectHotelPage, page }) => {
    await searchHotelPage.search(validSearch);
    await expect(page).toHaveURL(/SelectHotel\.php/);
    await expect(selectHotelPage.continueButton).toBeVisible();
  });

  test('TC_SRCH_02 search without a location shows an error', async ({ searchHotelPage }) => {
    await searchHotelPage.search({ checkIn: validSearch.checkIn, checkOut: validSearch.checkOut });
    await expect(searchHotelPage.locationError).toContainText(data.searchErrors.noLocation);
  });

  test('TC_SRCH_03 check-out date before check-in date shows an error', async ({ searchHotelPage }) => {
    await searchHotelPage.search({
      location: validSearch.location,
      checkIn: futureDate(5),
      checkOut: futureDate(2),
    });
    await expect(searchHotelPage.checkOutError).toContainText(data.searchErrors.checkOutBeforeCheckIn);
  });
});
