/**
 * Celia Infants Montessori School — site interactions
 */

(function () {
  "use strict";

  // Image slots: drop files in /images/ with these names to auto-load
  const IMAGE_MAP = {
    "about-main": "images/about.jpg",
    "day-at-celia": "images/day.jpg",
  };

  const navMenu = document.getElementById("navMenu");
  const navLinks = navMenu?.querySelectorAll("a") ?? [];
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  const yearEl = document.getElementById("year");
  const testimonialSlider = document.getElementById("testimonialSlider");
  const testimonialDots = document.getElementById("testimonialDots");

  // Footer year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll state (active nav link only)
  function onScroll() {
    updateActiveNav();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Close mobile nav when a link is tapped (toggle handled in nav.js)
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.matchMedia("(max-width: 768px)").matches && typeof window.celiaSetNavOpen === "function") {
        window.celiaSetNavOpen(false);
      }
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let current = "";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        current = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) {
        link.classList.toggle("active", href === `#${current}`);
      }
    });
  }

  // Scroll reveal — hero text shows immediately (school name must be visible on load)
  const revealEls = document.querySelectorAll(".reveal");

  revealEls.forEach((el) => {
    if (el.closest(".hero")) {
      el.classList.add("visible");
    }
  });

  const scrollRevealEls = [...revealEls].filter((el) => !el.closest(".hero"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    scrollRevealEls.forEach((el) => revealObserver.observe(el));
  } else {
    scrollRevealEls.forEach((el) => el.classList.add("visible"));
  }

  // Testimonials carousel
  const testimonials = testimonialSlider?.querySelectorAll(".testimonial") ?? [];
  let testimonialIndex = 0;
  let testimonialTimer;

  function showTestimonial(index) {
    testimonialIndex = (index + testimonials.length) % testimonials.length;
    testimonials.forEach((t, i) => {
      t.classList.toggle("active", i === testimonialIndex);
    });
    testimonialDots?.querySelectorAll("button").forEach((btn, i) => {
      btn.classList.toggle("active", i === testimonialIndex);
      btn.setAttribute("aria-selected", String(i === testimonialIndex));
    });
  }

  if (testimonials.length > 0 && testimonialDots) {
    testimonials.forEach((_, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `Testimonial ${i + 1}`);
      if (i === 0) btn.classList.add("active");
      btn.addEventListener("click", () => {
        showTestimonial(i);
        resetTestimonialTimer();
      });
      testimonialDots.appendChild(btn);
    });

    function resetTestimonialTimer() {
      clearInterval(testimonialTimer);
      testimonialTimer = setInterval(() => showTestimonial(testimonialIndex + 1), 6000);
    }

    resetTestimonialTimer();
  }

  // Contact form (demo — wire to backend later)
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");

    if (!name || !email) {
      formNote.textContent = "Please fill in all required fields.";
      formNote.className = "form-note";
      return;
    }

    formNote.textContent =
      "Thank you! Your message has been received. We'll be in touch soon.";
    formNote.className = "form-note success";
    contactForm.reset();
  });

  // Load images when files exist in /images/
  function tryLoadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function initImages() {
    for (const [slot, src] of Object.entries(IMAGE_MAP)) {
      const img = await tryLoadImage(src);
      if (!img) continue;

      const container = document.querySelector(`[data-image-slot="${slot}"]`);
      if (!container) continue;

      const placeholder = container.querySelector(".img-placeholder, .hero-placeholder");
      const imageEl = document.createElement("img");
      imageEl.src = src;
      imageEl.alt = getAltForSlot(slot);
      imageEl.loading = "lazy";
      container.classList.add("has-image");
      container.appendChild(imageEl);
      placeholder?.remove();
    }
  }

  function getAltForSlot(slot) {
    const labels = {
      hero: "Celia Infants Montessori School campus",
      "about-main": "Montessori classroom at Celia Infants Montessori School",
      "day-at-celia": "Children learning outdoors at Celia",
    };
    return labels[slot] || "Celia Infants Montessori School";
  }

  initImages();

  // Pull to refresh on mobile browsers (Expo WebView uses native pull-to-refresh)
  function initPullToRefresh() {
    if (window.ReactNativeWebView) return;
    if (!window.matchMedia("(max-width: 768px) and (pointer: coarse)").matches) return;

    const threshold = 72;
    let startY = 0;
    let pulling = false;

    const indicator = document.createElement("div");
    indicator.className = "ptr-indicator";
    indicator.setAttribute("aria-hidden", "true");
    indicator.innerHTML = '<span class="ptr-spinner"></span><span class="ptr-label">Pull to refresh</span>';
    document.body.prepend(indicator);

    const label = indicator.querySelector(".ptr-label");

    function atTop() {
      return window.scrollY <= 0;
    }

    document.addEventListener(
      "touchstart",
      (e) => {
        if (!atTop() || indicator.classList.contains("is-refreshing")) return;
        startY = e.touches[0].clientY;
        pulling = true;
      },
      { passive: true }
    );

    document.addEventListener(
      "touchmove",
      (e) => {
        if (!pulling || indicator.classList.contains("is-refreshing")) return;
        const delta = e.touches[0].clientY - startY;
        if (delta <= 8) {
          indicator.classList.remove("is-pulling");
          return;
        }
        if (!atTop()) {
          pulling = false;
          indicator.classList.remove("is-pulling");
          return;
        }
        indicator.classList.add("is-pulling");
        label.textContent = delta >= threshold ? "Release to refresh" : "Pull to refresh";
      },
      { passive: true }
    );

    function resetPull() {
      pulling = false;
      indicator.classList.remove("is-pulling");
      label.textContent = "Pull to refresh";
    }

    document.addEventListener("touchend", () => {
      if (!pulling || indicator.classList.contains("is-refreshing")) {
        resetPull();
        return;
      }

      const shouldRefresh = indicator.classList.contains("is-pulling") && label.textContent === "Release to refresh";
      resetPull();

      if (shouldRefresh) {
        indicator.classList.add("is-refreshing");
        label.textContent = "Refreshing…";
        window.location.reload();
      }
    });
  }

  initPullToRefresh();
})();
