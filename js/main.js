// Header behaviour shared by every page.
(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  // Home page: transparent header over the hero turns solid once scrolled.
  if (header && header.classList.contains("site-header--overlay")) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile menu
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      header.classList.toggle("is-scrolled", open || window.scrollY > 40);
    });
  }
})();
