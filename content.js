const box = document.createElement("div");
box.textContent = "Booking reminder will show here (unofficial demo)";
box.style.cssText =
  "position:fixed;bottom:20px;right:20px;z-index:99999;padding:16px;" +
  "background:#fff;color:#111;border:2px solid #1a73e8;border-radius:10px;";
document.body.appendChild(box);