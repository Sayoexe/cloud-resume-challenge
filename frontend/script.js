// Add your deployed API Gateway URL here to enable the live visitor counter.
const COUNTER_API_URL = "";

// 1. Dark / Light Mode Toggle
const themeBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme") || "dark";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

setTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// 2. Dropdown Menu Toggle
const dropdown = document.getElementById("actions-dropdown");
const dropdownBtn = dropdown.querySelector(".dropdown-btn");

dropdownBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = dropdown.classList.toggle("is-open");
  dropdownBtn.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("click", () => {
  dropdown.classList.remove("is-open");
  dropdownBtn.setAttribute("aria-expanded", "false");
});

// 3. Mobile Navigation Toggle
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// 4. Footer Year
document.getElementById("year").textContent = String(new Date().getFullYear());

// 5. Live Visitor Counter (API Gateway + Lambda + DynamoDB)
const heroCounter = document.getElementById("hero-visitor-count");
const footerCounter = document.getElementById("visitor-count");

function updateCounters(text) {
  heroCounter.textContent = text;
  footerCounter.textContent = text;
}

if (!COUNTER_API_URL) {
  updateCounters("Add API URL");
} else {
  fetch(COUNTER_API_URL)
    .then((res) => res.json())
    .then((data) => {
      const count = data.count ?? data.visitorCount ?? data.visitors;
      updateCounters(`${Number(count).toLocaleString()} visitors`);
    })
    .catch(() => {
      updateCounters("Unavailable");
    });
}
