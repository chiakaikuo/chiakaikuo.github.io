// Older shared links used fragments on the home page.
if (document.getElementById("home")) {
  const header = document.querySelector("[data-header]");
  const updateHeader = () => header.classList.toggle("on-cover", window.scrollY < 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const destinations = {
    "research.html": /^(research|selected-)/,
    "publications.html": /^(publication|all-publications-title|paper-)/,
    "talks.html": /^(talks|talk-)/,
    "cv.html": /^(cv|teaching)/,
  };

  function followLegacyLink() {
    const id = location.hash.slice(1);
    const page = Object.keys(destinations).find((key) => destinations[key].test(id));
    if (page) location.replace(page + location.search + location.hash);
  }

  followLegacyLink();
  window.addEventListener("hashchange", followLegacyLink);
}

const toggle = document.querySelector("[data-nav-toggle]");
const menu = document.querySelector("[data-nav-menu]");
const navLinks = [...menu.querySelectorAll("a")];
const mobileViewport = window.matchMedia("(max-width: 800px)");

function setMenuOpen(open) {
  menu.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  toggle.title = open ? "Close navigation" : "Open navigation";
}

toggle.addEventListener("click", () => {
  setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
});

document.addEventListener("focusin", (event) => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenuOpen(false);
});

mobileViewport.addEventListener("change", () => setMenuOpen(false));
// Keep all navigation links visible if JavaScript never initializes.
document.querySelector("[data-header]").classList.add("nav-ready");
document.querySelector("[data-year]").textContent = new Date().getFullYear();
