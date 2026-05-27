/**
 * Mobile nav — loaded early so the menu works even if other scripts fail
 */
(function () {
  "use strict";

  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("navDrawer");
  var backdrop = document.getElementById("navBackdrop");

  if (!toggle || !drawer) return;

  function isMobile() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  function setNavOpen(open) {
    drawer.classList.toggle("is-open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("nav-open", open);
  }

  window.celiaSetNavOpen = setNavOpen;

  toggle.addEventListener("click", function (e) {
    if (!isMobile()) return;
    e.preventDefault();
    e.stopPropagation();
    setNavOpen(!drawer.classList.contains("is-open"));
  });

  if (backdrop) {
    backdrop.addEventListener("click", function () {
      setNavOpen(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });

  window.addEventListener("resize", function () {
    if (!isMobile() && drawer.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });
})();
