
// API Gateway URL for Live Visitor Counter
const COUNTER_API_URL =
  "https://1ohkpp1gld.execute-api.ap-south-1.amazonaws.com/views";


// 1. Dark / Light Mode Toggle
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme") || "dark";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (themeBtn) {
    themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
  }
}

setTheme(savedTheme);

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}


// 2. Dropdown Menu Toggle
const dropdown = document.getElementById("actions-dropdown");

if (dropdown) {
  const dropdownBtn = dropdown.querySelector(".dropdown-btn");

  if (dropdownBtn) {
    dropdownBtn.addEventListener("click", (event) => {
      event.stopPropagation();

      const isOpen = dropdown.classList.toggle("is-open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", () => {
      dropdown.classList.remove("is-open");
      dropdownBtn.setAttribute("aria-expanded", "false");
    });
  }
}


// 3. Mobile Navigation Toggle
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}


// 4. Footer Year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}


// 5. Live Visitor Counter (API Gateway + Lambda + DynamoDB)
const heroCounter = document.getElementById("hero-visitor-count");
const footerCounter = document.getElementById("visitor-count");
const headerCounter = document.getElementById("header-visitor-count");


function updateCounters(text, headerText = text) {
  if (heroCounter) {
    heroCounter.textContent = text;
  }

  if (footerCounter) {
    footerCounter.textContent = text;
  }

  if (headerCounter) {
    headerCounter.textContent = headerText;
  }
}

if (!COUNTER_API_URL) {
  updateCounters("Add API URL");
} else {
  updateCounters("Loading...");

  fetch(COUNTER_API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error("API request failed");
      }

      return response.json();
    })
    .then((data) => {

      const count = Number(
  data.views ?? data.count ?? data.visitorCount ?? data.visitors ?? 0
);

updateCounters(`${count.toLocaleString()} visitors`);
    })
    .catch((error) => {
      console.error("Visitor counter error:", error);
      updateCounters("Unavailable");
    });
}
