// Add the deployed API Gateway URL here to enable the live visitor counter.
const COUNTER_API_URL = "";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const counter = document.querySelector("#visitor-count");
if (counter) {
  if (!COUNTER_API_URL) {
    counter.textContent = "Add API URL to script.js";
  } else {
    fetch(COUNTER_API_URL, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Visitor counter request failed (${response.status})`);
        }
        return response.json();
      })
      .then((data) => {
        const count = data.count ?? data.visitorCount ?? data.visitors;
        if (!Number.isFinite(Number(count)) || Number(count) < 0) {
          throw new Error("Visitor counter returned an invalid count");
        }
        counter.textContent = `${Number(count).toLocaleString()} visitors`;
      })
      .catch((error) => {
        console.error("Could not load visitor count:", error);
        counter.textContent = "Counter unavailable";
      });
  }
}