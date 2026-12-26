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

const sections = navLinks.map((link) => document.querySelector(link.hash));
let scrollPending = false;

function updateActiveSection() {
  let activeSection = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 140) activeSection = section;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
    activeSection = sections[sections.length - 1];
  }
  navLinks.forEach((link) => {
    const active = link.hash === `#${activeSection.id}`;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollPending = false;
}

function scheduleSectionUpdate() {
  if (scrollPending) return;
  scrollPending = true;
  window.requestAnimationFrame(updateActiveSection);
}

window.addEventListener("scroll", scheduleSectionUpdate, { passive: true });
window.addEventListener("resize", scheduleSectionUpdate);
window.addEventListener("load", scheduleSectionUpdate);
updateActiveSection();

const tools = document.querySelector("[data-publication-tools]");
const search = document.querySelector("#publication-search");
const topic = document.querySelector("#publication-topic");
const year = document.querySelector("#publication-year");
const count = document.querySelector("[data-result-count]");
const empty = document.querySelector("[data-empty-results]");
const reset = document.querySelector("[data-reset-search]");
const topicTerms = {
  amplitudes: "scattering amplitudes",
  geometry: "positive geometry",
  correlators: "correlators correlation functions",
  cosmology: "cosmology cosmological",
};

function normalize(value) {
  return value.normalize("NFKD").toLowerCase()
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bdoi:\s*/g, "")
    .replace(/https?:\/\/(?:dx\.)?doi\.org\//g, "")
    .replace(/%28/g, "(").replace(/%29/g, ")")
    .replace(/(?:https?:\/\/arxiv\.org\/(?:abs|pdf)\/|arxiv:\s*)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?/g, "$1")
    .replace(/[-\u2010-\u2015,]/g, " ")
    .trim();
}

const papers = [...document.querySelectorAll(".publication-list > li")].map((element) => {
  const topics = (element.dataset.topics || "").split(" ");
  const dois = [...element.querySelectorAll('a[href^="https://doi.org/"]')].map((link) => link.href);
  return {
    element,
    topics,
    year: element.querySelector(".pub-year").textContent.trim(),
    text: normalize([element.textContent, element.dataset.authors, element.dataset.keywords,
      ...topics.map((key) => topicTerms[key]), ...dois].join(" ")),
  };
});

// Derive filter options from the publication list so future additions need only HTML edits.
[...new Set(papers.map((paper) => paper.year))].sort((a, b) => b.localeCompare(a)).forEach((value) => {
  year.add(new Option(value, value));
});

function filterPublications() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let matches = 0;
  papers.forEach((paper) => {
    const visible = (year.value === "all" || paper.year === year.value)
      && (topic.value === "all" || paper.topics.includes(topic.value))
      && terms.every((term) => paper.text.includes(term));
    paper.element.hidden = !visible;
    if (visible) matches += 1;
  });
  count.textContent = `${matches} ${matches === 1 ? "paper" : "papers"}`;
  empty.hidden = matches !== 0;
  reset.hidden = !search.value && topic.value === "all" && year.value === "all";
  scheduleSectionUpdate();
}

function clearFilters() {
  search.value = "";
  topic.value = "all";
  year.value = "all";
  filterPublications();
}

function revealPublication(id) {
  const publication = document.getElementById(id);
  if (!publication?.matches(".publication-list > li") || !publication.hidden) return null;
  clearFilters();
  return publication;
}

// A same-page link can target an item hidden by any combination of filters.
document.querySelectorAll('a[href^="#paper-"]').forEach((link) => {
  link.addEventListener("click", () => revealPublication(link.hash.slice(1)));
});

window.addEventListener("hashchange", () => {
  const publication = revealPublication(window.location.hash.slice(1));
  if (publication) publication.scrollIntoView({ block: "start" });
});

tools.addEventListener("submit", (event) => event.preventDefault());
search.addEventListener("input", filterPublications);
topic.addEventListener("change", filterPublications);
year.addEventListener("change", filterPublications);
tools.addEventListener("reset", (event) => {
  event.preventDefault();
  clearFilters();
  search.focus();
});

tools.hidden = false;
filterPublications();
revealPublication(window.location.hash.slice(1));
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const statusMessage = document.querySelector("[data-copy-status]");
const copyDialog = document.querySelector(".copy-dialog");
let statusTimer;

function announce(message) {
  statusMessage.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { statusMessage.textContent = ""; }, 2500);
}

async function copyText(label, text) {
  try {
    // Safari needs the clipboard action to start during the click, before the fetch resolves.
    if (window.ClipboardItem && navigator.clipboard?.write) {
      const blob = text.then((value) => new Blob([value], { type: "text/plain" }));
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
    } else {
      await navigator.clipboard.writeText(await text);
    }
    announce(label === "BibTeX" ? "BibTeX copied" : "Paper link copied");
  } catch {
    // Clipboard permission may be unavailable, even when downloads work.
    const field = copyDialog.querySelector("textarea");
    field.value = await text;
    field.rows = Math.min(16, field.value.split("\n").length + 1);
    copyDialog.querySelector("h2").textContent = label;
    copyDialog.showModal();
    field.select();
  }
}

function copyButton(icon, label, title, getText) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-tool";
  button.dataset.tooltip = "Copy " + label;
  button.setAttribute("aria-label", button.dataset.tooltip + ": " + title);
  const glyph = document.createElement("span");
  glyph.className = "icon icon-" + icon;
  glyph.setAttribute("aria-hidden", "true");
  button.append(glyph);
  button.addEventListener("click", async () => {
    try {
      await copyText(label, getText());
    } catch {
      announce("Could not load " + label + ". Please try again.");
    }
  });
  return button;
}

const site = document.querySelector('link[rel="canonical"]').href;
for (const { element } of papers) {
  const title = element.querySelector("h4").textContent;
  element.append(copyButton("link", "paper link", title, () => Promise.resolve(site + "#" + element.id)));
}

// Local file previews cannot fetch adjacent files. Keep the original BibTeX download in all modes.
if (location.protocol !== "file:") {
  document.querySelectorAll('.pub-links a[download]').forEach((link) => {
    const title = link.closest("article, li").querySelector("h4").textContent;
    const actions = document.createElement("span");
    actions.className = "citation-actions";
    link.replaceWith(actions);
    actions.append(link, copyButton("copy", "BibTeX", title, async () => {
      const response = await fetch(link.href);
      if (!response.ok) throw new Error("Missing citation");
      const citation = await response.text();
      if (!citation.trimStart().startsWith("@")) throw new Error("Invalid citation");
      return citation;
    }));
  });
}
