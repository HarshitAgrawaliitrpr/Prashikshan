function getBookingDate(travelDate) {
  // "2026-12-20" becomes [2026, 12, 20]
  const [year, month, day] = travelDate.split("-").map(Number);

  // Months start at 0, so December (12) becomes 11
  const date = new Date(year, month - 1, day);

  // Move back 60 days
  date.setDate(date.getDate() - 60);

  return date;
}

