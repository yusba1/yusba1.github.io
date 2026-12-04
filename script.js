// Without JavaScript, the citations remain readable as ordinary text.
for (const toggle of document.querySelectorAll(".bib-toggle")) {
  const panel = document.getElementById(toggle.getAttribute("aria-controls"));
  const copy = panel.querySelector(".copy-button");
  const code = panel.querySelector("code");
  const status = panel.querySelector(".copy-status");

  panel.inert = true;
  toggle.hidden = false;
  copy.hidden = false;

  toggle.addEventListener("click", () => {
    const open = panel.inert;
    toggle.setAttribute("aria-expanded", String(open));
    panel.inert = !open;
    status.textContent = "";
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Copied to clipboard.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Citation selected. Use your device’s copy command.";
    }
  });
}

const navLinks = Array.from(document.querySelectorAll(".site-header nav a"));
const sections = navLinks.map(link => document.querySelector(link.hash));
const header = document.querySelector(".site-header");
let scheduled = false;

function markCurrentSection() {
  const offset = header.offsetHeight + 28;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) current = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    const linkedSection = sections.find(section => "#" + section.id === location.hash);
    current = linkedSection && linkedSection.getBoundingClientRect().top >= 0
      ? linkedSection
      : sections[sections.length - 1];
  }
  for (const link of navLinks) {
    if (link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  scheduled = false;
}

function scheduleNavUpdate() {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(markCurrentSection);
  }
}

window.addEventListener("scroll", scheduleNavUpdate, { passive: true });
window.addEventListener("resize", scheduleNavUpdate);
window.addEventListener("hashchange", scheduleNavUpdate);
window.addEventListener("pageshow", scheduleNavUpdate);
markCurrentSection();
