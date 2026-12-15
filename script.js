// Highlight the nav link for the section currently on screen.
// Without JavaScript nothing changes: the nav links still jump to each section.
const links = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
let currentId = null;

function setCurrent(id) {
  currentId = id;
  for (const a of links) {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
}

if ("IntersectionObserver" in window) {
  // Watch a thin band about halfway down the screen; the section crossing it is "current".
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) setCurrent(entry.target.id);
      else if (entry.target.id === currentId) setCurrent(null);
    }
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
}
