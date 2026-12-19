// The box
const box = document.createElement("div");
box.style.cssText =
  "position:fixed;bottom:20px;right:20px;z-index:99999;padding:16px;" +
  "background:#fff;color:#111;border:2px solid #1a73e8;border-radius:10px;";

// What goes inside it
const title = document.createElement("p");
title.textContent = "Booking reminder (unofficial demo)";

const input = document.createElement("input");
input.type = "date";

const button = document.createElement("button");
button.textContent = "When does booking open?";

const result = document.createElement("p");

// What happens on click
button.addEventListener("click", () => {
  if (!input.value) {
    result.textContent = "Please pick a travel date first.";
    return;
  }
  const opens = getBookingDate(input.value);
  result.textContent = "Booking opens: " + opens.toDateString() + ", 8 AM";
});

// Put it all on the page
box.append(title, input, button, result);
document.body.appendChild(box);
let lastUrl = "";

function readTripFromPage() {
  if (location.href === lastUrl) return; // same page, nothing new
  lastUrl = location.href;

  const match = location.pathname.match(
    /\/from\/([^/]+)\/to\/([^/]+)\/(\d{2})-(\d{2})-(\d{4})/
  );
  if (!match) return; // not a search results page

  const [, from, to, day, month, year] = match;
  title.textContent = decodeURIComponent(from) + " → " + decodeURIComponent(to);
  input.value = `${year}-${month}-${day}`;
  button.click(); // show the result straight away
}

setInterval(readTripFromPage, 1000);