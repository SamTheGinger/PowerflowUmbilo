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

  // Disable the right-click menu and dragging on images ("Save image as…", "Open image in new tab").
  // One listener on the document covers every image, including ones added later.
  const isImage = (target) => target instanceof Element && target.closest("img, picture");
  document.addEventListener("contextmenu", (e) => {
    if (isImage(e.target)) e.preventDefault();
  });
  document.addEventListener("dragstart", (e) => {
    if (isImage(e.target)) e.preventDefault();
  });

  // Enquiry form (contact page): open the visitor's email app with the enquiry filled in.
  // Forms without data-mailto (e.g. pointed at a form service) submit normally.
  const form = document.querySelector(".enquiry-form[data-mailto]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const value = (name) => form.elements[name].value.trim();
      const subject = `Website enquiry from ${value("name")}` + (value("product") ? ` (${value("product")})` : "");
      const body = [
        `Name: ${value("name")}`,
        `Email: ${value("email")}`,
        `Phone: ${value("phone") || "-"}`,
        `Vehicle / product code: ${value("product") || "-"}`,
        "",
        value("message"),
      ].join("\n");

      window.location.href =
        `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      const status = form.querySelector(".form-status");
      if (status) {
        status.textContent =
          `Your email app should open with your enquiry ready to send. If it doesn't, email us at ${form.dataset.mailto}.`;
      }
    });
  }
})();
