/** Returns a date `daysFromToday` days ahead formatted dd/mm/yyyy (Adactin's date format). */
function futureDate(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

module.exports = { futureDate };
