/**
 * Light performance helpers — prefetch gallery, respect slow connections
 */
(function () {
  "use strict";

  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = conn && (conn.saveData || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g");

  function prefetch(href, as) {
    if (saveData || document.querySelector('link[rel="prefetch"][href="' + href + '"]')) return;
    var link = document.createElement("link");
    link.rel = "prefetch";
    if (as) link.as = as;
    link.href = href;
    document.head.appendChild(link);
  }

  var GALLERY_WARM_IMAGES = [
    "images/gallery/school-spirit-1.jpg",
    "images/gallery/school-spirit-2.jpg",
    "images/gallery/school-spirit-3.jpg",
    "images/gallery/school-spirit-4.jpg",
    "images/gallery/discovering-nature-1.jpg",
    "images/gallery/discovering-nature-2.jpg",
  ];

  function warmGallery() {
    prefetch("gallery.html");
    prefetch("js/gallery.js?v=14");
    prefetch("css/styles.css?v=60");
    GALLERY_WARM_IMAGES.forEach(function (src) {
      prefetch(src, "image");
    });
  }

  document.querySelectorAll('a[href*="gallery.html"]').forEach(function (anchor) {
    anchor.addEventListener("mouseenter", warmGallery, { once: true, passive: true });
    anchor.addEventListener("focus", warmGallery, { once: true });
    anchor.addEventListener("touchstart", warmGallery, { once: true, passive: true });
  });

  if (!saveData) {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(warmGallery, { timeout: 3000 });
    } else {
      window.setTimeout(warmGallery, 2500);
    }
  }
})();
