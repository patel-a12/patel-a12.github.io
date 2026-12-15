// Highlight the nav link for the section currently on screen.
// Without JavaScript nothing changes: the nav links still jump to each section.
const LINE = 90; // px from the top of the screen, just below the pinned nav (~65px tall)
const links = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const onScreen = (el) => { const r = el.getBoundingClientRect(); return r.bottom > LINE && r.top < innerHeight; };

function update() {
  // Current = the last section whose top has passed the line.
  let current = sections.filter((s) => s.getBoundingClientRect().top <= LINE).pop();
  // At the bottom, short sections can't reach the line: use the clicked one if visible, else the last.
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    const clicked = sections.find((s) => "#" + s.id === location.hash);
    current = clicked && onScreen(clicked) ? clicked : sections[sections.length - 1];
  }
  for (const a of links) {
    if (current && a.getAttribute("href") === "#" + current.id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}

if ("IntersectionObserver" in window) {
  // Re-check when anything crosses the line, or when the footer comes fully into view.
  const observer = new IntersectionObserver(update, { rootMargin: `-${LINE}px 0px 0px 0px`, threshold: [0, 1] });
  document.querySelectorAll("main > *, footer").forEach((el) => observer.observe(el));
  window.addEventListener("hashchange", update); // a click at the bottom may not scroll the page
}
