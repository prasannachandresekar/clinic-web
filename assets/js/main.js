// ===== Theme Toggle (Light/Dark) =====
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);

  const updateIcon = () => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.innerHTML = isDark
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon-stars"></i>';
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  };

  window.toggleTheme = function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateIcon();
  };

  document.addEventListener("DOMContentLoaded", updateIcon);
})();

// ===== Back to Top =====
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  const onScroll = () => {
    btn.style.display = window.scrollY > 450 ? "flex" : "none";
  };

  window.addEventListener("scroll", onScroll);
  onScroll();

  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});

// ===== Simple Filters for Blog =====
document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("blogSearch");
  const filter = document.getElementById("blogFilter");
  const cards = document.querySelectorAll("[data-blog-card]");

  if (!search || !filter || cards.length === 0) return;

  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const tag = filter.value;

    cards.forEach((c) => {
      const title = (c.getAttribute("data-title") || "").toLowerCase();
      const category = c.getAttribute("data-category") || "All";
      const matchesQ = !q || title.includes(q);
      const matchesTag = tag === "All" || category === tag;
      c.style.display = matchesQ && matchesTag ? "" : "none";
    });
  };

  search.addEventListener("input", apply);
  filter.addEventListener("change", apply);
});