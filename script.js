// =========================================================
// Personal Portfolio - script.js
// Handles: mobile menu, navbar shadow, active link,
// typing effect, footer year
// =========================================================

const header = document.getElementById("header");
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav__link");

// ---------- 1. Mobile menu ----------
function setMenu(open) {
  navMenu.classList.toggle("is-open", open);
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
  setMenu(!navMenu.classList.contains("is-open"));
});

// Close the menu after choosing a link, or with the Escape key
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Close the menu if the window grows back to desktop width
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) setMenu(false);
});

// ---------- 2. Navbar shadow after scrolling ----------
function updateHeaderShadow() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", updateHeaderShadow);
updateHeaderShadow();

// ---------- 3. Highlight the nav link of the section in view ----------
const sections = document.querySelectorAll("main section[id]");

function highlightActiveLink() {
  const line = window.scrollY + window.innerHeight * 0.35;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (section.offsetTop <= line) currentId = section.id;
  });

  // At the very bottom of the page, highlight the last section
  const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
  if (atBottom) currentId = sections[sections.length - 1].id;

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
  });
}
window.addEventListener("scroll", highlightActiveLink);
highlightActiveLink();

// ---------- 4. Typing effect in the hero ----------
// Edit the phrases below to change what gets typed.
const phrases = [
  "web applications",
  "PHP and MySQL systems",
  "Django projects",
  "clean, simple interfaces"
];

const typedElement = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let phraseIndex = 0; // which phrase we are on
let letterCount = 0; // how many letters are showing
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  letterCount += deleting ? -1 : 1;
  typedElement.textContent = phrase.slice(0, letterCount);

  let delay = deleting ? 40 : 80;

  if (!deleting && letterCount === phrase.length) {
    deleting = true;   // finished typing: wait, then start deleting
    delay = 1600;
  } else if (deleting && letterCount === 0) {
    deleting = false;  // finished deleting: move to the next phrase
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(type, delay);
}

// If the visitor prefers reduced motion, keep the first phrase still
if (reduceMotion) {
  typedElement.textContent = phrases[0];
} else {
  letterCount = typedElement.textContent.length; // start from the text already in the HTML
  deleting = true;
  setTimeout(type, 1200);
}

// ---------- 5. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
