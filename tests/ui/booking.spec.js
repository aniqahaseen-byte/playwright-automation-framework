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

test.describe('Select & Book Hotel', () => {
  test.beforeEach(async ({ page, searchHotelPage }) => {
    await loginAsValidUser(page);
    await searchHotelPage.search(validSearch);
    await expect(page).toHaveURL(/SelectHotel\.php/);
  });

  test('TC_BOOK_01 end-to-end hotel booking completes with an order number', async ({
    selectHotelPage, bookHotelPage, confirmationPage, page,
  }) => {
    await selectHotelPage.selectFirstHotel();
    await selectHotelPage.continue();
    await expect(page).toHaveURL(/BookHotel\.php/);
    await bookHotelPage.fillDetails(data.customer);
    await bookHotelPage.submit();
    await expect(page).toHaveURL(/BookingConfirm\.php/);
    await expect(confirmationPage.orderNumber).not.toHaveValue('');
  });

  test('TC_BOOK_02 continuing without selecting a hotel shows an error', async ({ selectHotelPage }) => {
    await selectHotelPage.continue();
    await expect(selectHotelPage.error).toContainText(data.selectErrors.noHotelSelected);
  });

  test('TC_BOOK_03 booking without a first name shows an error', async ({ selectHotelPage, bookHotelPage }) => {
    await selectHotelPage.selectFirstHotel();
    await selectHotelPage.continue();
    await bookHotelPage.fillDetails({ ...data.customer, firstName: '' });
    await bookHotelPage.submit();
    await expect(bookHotelPage.firstNameError).toContainText(data.bookingErrors.noFirstName);
  });
});
