// NAVBAR ACTIVE LINK HIGHLIGHT
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((sec) => {
    const top = window.scrollY;
    if (top >= sec.offsetTop - 100) current = sec.getAttribute("id");
  });

  navLinks.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});

// SKILL BAR ANIMATION
const skillBars = document.querySelectorAll(".progress");

function fillBars() {
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("data-width");
    bar.style.width = width;
  });
}

window.addEventListener("scroll", () => {
  const skillsSection = document.querySelector("#skills");
  if (window.scrollY >= skillsSection.offsetTop - 300) {
    fillBars();
  }
});
