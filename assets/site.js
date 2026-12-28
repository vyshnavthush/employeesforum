// Shared by every page. Loaded first in <body> so saved display settings
// apply before anything is drawn.
const displayPrefs = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } }
};

const DEFAULT_FONT_SIZE = 16;
let currentFontSize = Number(displayPrefs.get("kfb-font-size")) || DEFAULT_FONT_SIZE;
if (currentFontSize !== DEFAULT_FONT_SIZE) {
  document.documentElement.style.fontSize = currentFontSize + "px";
}
if (displayPrefs.get("kfb-contrast") === "high") {
  document.body.classList.add("high-contrast");
}

function announce(message) {
  const announcer = document.getElementById("a11y-announcer");
  if (!announcer) return;
  announcer.textContent = "";
  setTimeout(() => { announcer.textContent = message; }, 50);
}

// Newest first. Dates are written DD-MM-YYYY.
function parseOrderDate(date) {
  const [day, month, year] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}
function newestFirst(orders) {
  return [...orders].sort((a, b) => parseOrderDate(b.date) - parseOrderDate(a.date));
}

document.addEventListener("DOMContentLoaded", () => {
  // Text size
  function setFontSize(size, message) {
    currentFontSize = size;
    document.documentElement.style.fontSize = size + "px";
    displayPrefs.set("kfb-font-size", String(size));
    announce(message);
  }
  document.getElementById("font-increase").addEventListener("click", () => {
    if (currentFontSize < 22) setFontSize(currentFontSize + 2, `Font size increased to ${currentFontSize + 2} pixels`);
  });
  document.getElementById("font-decrease").addEventListener("click", () => {
    if (currentFontSize > 12) setFontSize(currentFontSize - 2, `Font size decreased to ${currentFontSize - 2} pixels`);
  });
  document.getElementById("font-reset").addEventListener("click", () => {
    setFontSize(DEFAULT_FONT_SIZE, "Font size reset to default");
  });

  // High contrast
  const contrastBtn = document.getElementById("contrast-toggle");
  contrastBtn.setAttribute("aria-pressed", String(document.body.classList.contains("high-contrast")));
  contrastBtn.addEventListener("click", () => {
    const enabled = document.body.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", String(enabled));
    displayPrefs.set("kfb-contrast", enabled ? "high" : "normal");
    announce(enabled ? "High contrast mode enabled" : "High contrast mode disabled");
  });

  // Mobile menu (the Tech Guide has no collapsing menu)
  const menuBtn = document.getElementById("mobile-menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      document.getElementById("mobile-menu").classList.toggle("hidden", !open);
      document.getElementById("menu-icon-open").classList.toggle("hidden", open);
      document.getElementById("menu-icon-close").classList.toggle("hidden", !open);
    });
  }
});
