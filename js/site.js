/* ==========================================================================
   KFB Employees Forum — Shared Accessibility & Navigation Script
   Handles font-size scaling, high-contrast toggle, live announcements,
   and keyboard-accessible mobile menu across all pages.
   ========================================================================== */

(function () {
  const FONT_KEY = "kfb-font-size";
  const CONTRAST_KEY = "kfb-high-contrast";
  const DEFAULT_FONT = 16;
  const MIN_FONT = 12;
  const MAX_FONT = 22;

  const announcer = document.getElementById("a11y-announcer");

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 50);
  }

  window.kfbAnnounce = announce;

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }

  // Font size controls (persisted across pages)
  let currentFontSize = DEFAULT_FONT;
  const savedFont = parseInt(readStorage(FONT_KEY) || "", 10);
  if (!Number.isNaN(savedFont) && savedFont >= MIN_FONT && savedFont <= MAX_FONT) {
    currentFontSize = savedFont;
    document.documentElement.style.fontSize = currentFontSize + "px";
  }

  const fontIncreaseBtn = document.getElementById("font-increase");
  const fontDecreaseBtn = document.getElementById("font-decrease");
  const fontResetBtn = document.getElementById("font-reset");

  if (fontIncreaseBtn) {
    fontIncreaseBtn.addEventListener("click", () => {
      if (currentFontSize < MAX_FONT) {
        currentFontSize += 2;
        document.documentElement.style.fontSize = currentFontSize + "px";
        writeStorage(FONT_KEY, String(currentFontSize));
        announce("Font size increased to " + currentFontSize + " pixels");
      } else {
        announce("Maximum font size reached");
      }
    });
  }

  if (fontDecreaseBtn) {
    fontDecreaseBtn.addEventListener("click", () => {
      if (currentFontSize > MIN_FONT) {
        currentFontSize -= 2;
        document.documentElement.style.fontSize = currentFontSize + "px";
        writeStorage(FONT_KEY, String(currentFontSize));
        announce("Font size decreased to " + currentFontSize + " pixels");
      } else {
        announce("Minimum font size reached");
      }
    });
  }

  if (fontResetBtn) {
    fontResetBtn.addEventListener("click", () => {
      currentFontSize = DEFAULT_FONT;
      document.documentElement.style.fontSize = DEFAULT_FONT + "px";
      writeStorage(FONT_KEY, String(DEFAULT_FONT));
      announce("Font size reset to default");
    });
  }

  // High contrast toggle (persisted across pages)
  const contrastBtn = document.getElementById("contrast-toggle");
  const savedContrast = readStorage(CONTRAST_KEY) === "true";

  if (savedContrast) {
    document.body.classList.add("high-contrast");
    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", "true");
    }
  }

  if (contrastBtn) {
    contrastBtn.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("high-contrast");
      contrastBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
      writeStorage(CONTRAST_KEY, enabled ? "true" : "false");
      announce(enabled ? "High contrast mode enabled" : "High contrast mode disabled");
    });
  }

  // Mobile navigation menu toggle with Escape key support
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenuBtn || !mobileMenu) return;
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("hidden", !isOpen);
    if (iconOpen) iconOpen.classList.toggle("hidden", isOpen);
    if (iconClose) iconClose.classList.toggle("hidden", !isOpen);
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isExpanded);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenuBtn.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        mobileMenuBtn.focus();
      }
    });
  }
})();
