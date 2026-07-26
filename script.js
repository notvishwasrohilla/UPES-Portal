// UPES Portal — dashboard skeleton interactivity
(function () {
  "use strict";

  // ----- Sidebar active state (client-side nav placeholder) -----
  const navItems = document.querySelectorAll(".nav-item[data-page]");
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      navItems.forEach((n) => n.classList.remove("is-active"));
      item.classList.add("is-active");
      // Later: swap the #content view based on item.dataset.page
      console.log("navigate ->", item.dataset.page);
      closeSidebarOnMobile();
    });
  });

  // ----- Mobile sidebar toggle -----
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("is-open"));
  }
  function closeSidebarOnMobile() {
    if (window.matchMedia("(max-width: 640px)").matches) {
      sidebar.classList.remove("is-open");
    }
  }

  // ----- Theme toggle (session only) -----
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    themeToggle.addEventListener("click", () => {
      const dark = root.getAttribute("data-theme") === "dark";
      root.setAttribute("data-theme", dark ? "light" : "dark");
      icon.className = dark ? "ti ti-moon" : "ti ti-sun";
    });
  }

  // ----- Magic-bento glow: each tile tracks the cursor -----
  // Sets --mx / --my (in %) on the hovered tile so the CSS radial glow follows.
  const tiles = document.querySelectorAll(".tile");
  tiles.forEach((tile) => {
    tile.addEventListener("pointermove", (e) => {
      const r = tile.getBoundingClientRect();
      const mx = ((e.clientX - r.left) / r.width) * 100;
      const my = ((e.clientY - r.top) / r.height) * 100;
      tile.style.setProperty("--mx", mx.toFixed(1) + "%");
      tile.style.setProperty("--my", my.toFixed(1) + "%");
    });
  });

  // Respect reduced-motion: disable hover lift transform
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".tile").forEach((t) => (t.style.transition = "none"));
  }
})();
