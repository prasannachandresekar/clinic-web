document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("[data-section-link]");
  const sections = document.querySelectorAll("[data-section]");

  const show = (id) => {
    sections.forEach(s => s.classList.add("d-none"));
    const el = document.getElementById(id);
    if (el) el.classList.remove("d-none");
    links.forEach(l => l.classList.remove("active"));
    const active = document.querySelector(`[data-section-link="${id}"]`);
    if (active) active.classList.add("active");
  };

  links.forEach(l => {
    l.addEventListener("click", (e) => {
      e.preventDefault();
      show(l.getAttribute("data-section-link"));
    });
  });

  show("section-analytics");
});