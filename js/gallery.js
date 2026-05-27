/**

 * Gallery page — photo grids (2 per row) from /images/gallery/

 */

(function () {

  "use strict";



  const DEFAULT_PHOTOS_PER_SECTION = 6;



  const GALLERY_SECTIONS = {

    "school-spirit": {

      count: 10,

      label: "School spirit photo",

      alts: [

        "Two boys in Celia school uniforms smiling together outdoors",

        "Children and teachers in matching blue shirts during a group activity",

        "Child in a Celia Infants Montessori School shirt looking out on campus",

        "Children in plaid uniforms playing together in the classroom",

        "Children in uniform learning together at a green activity table",

        "Teacher leading a fruit lesson with children gathered around a table",

        "Children building a tall block tower together in class",

        "Young child playing on the classroom green learning mat",

        "Teacher guiding a child one-on-one at a classroom table",

        "Children in uniform exploring fruit during a hands-on lesson",

      ],

    },

    "discovering-nature": {

      count: 3,

      label: "Discovering nature photo",

      alts: [

        "Kindergarten children in uniform learning about fruit on a tree outdoors",

        "Kindergarten students and their teacher gathered around a tree in the school garden",

        "Teacher guiding kindergarten learners as they explore a fruit tree together",

      ],

    },

    excursion: {
      count: 10,
      label: "Excursion photo",
      alts: [
        "Kindergarten student and teacher observing a crocodile on a school excursion",
        "Celia Infants students and staff on a group field trip outdoors",
        "Kindergarten learners in blue shirts on a paved path during an excursion",
        "Child and teacher learning about wildlife on a supervised school trip",
        "Young girl touching a crocodile tail with her teacher on an excursion",
        "Kindergarten boy exploring nature beside a crocodile with adult supervision",
        "Students in Celia Infants shirts walking together on a field trip",
        "Kindergarten child crouching safely beside a crocodile with a teacher",
        "Teacher guiding a student during a hands-on excursion by the water",
        "Celia Infants kindergarten class gathered outdoors on an educational trip",
      ],
    },
    "play-time": {
      count: 9,
      label: "Play time photo",
      alts: [
        "Kindergarten boy in school uniform riding a pink scooter indoors",
        "Children playing on a colorful caterpillar tunnel and rockers outdoors",
        "Boy crawling through a yellow caterpillar play tunnel on green turf",
        "Kindergarten children playing together on a bright outdoor play structure",
        "Girl in uniform on a seesaw at the school playground",
        "Boy laughing while playing on a caterpillar tunnel outdoors",
        "Kindergarten students on rocking horses in the playground",
        "Children in uniform playing together on outdoor rocking toys",
        "Boys jumping on the school trampoline in Celia Infants shirts",
      ],
    },
    "examination-time": {
      count: 6,
      label: "Examination time photo",
      alts: [
        "Kindergarten girl concentrating on a mid-term assessment worksheet at a green table",
        "Children in uniform working quietly on papers during examination time",
        "Young girl matching shapes on a numeracy assessment at a yellow table",
        "Kindergarten class seated at colorful tables during a focused assessment",
        "Boy completing a Celia Infants numeracy examination with pencil in hand",
        "Kindergarten boy coloring a worksheet during examination time in class",
      ],
    },
    portraits: {
      count: 9,
      label: "Portrait photo",
      alts: [
        "Young girl in colorful Kente dress portrait outdoors at Celia",
        "Child in traditional Kente wrap with beaded jewelry on the playground",
        "Girl in Kente cloth and headwrap with traditional body art",
        "Three boys in traditional dress standing together for a portrait",
        "Young girl in yellow Kente wrap and headscarf outdoors",
        "Boy in striped traditional smock portrait on the playground",
        "Group of kindergarten children in cultural dress at Celia",
        "Four children in traditional outfits posing together indoors",
        "Boy in Kente outfit and white hat standing proudly outdoors",
      ],
    },

  };



  const SEEDED_IMAGES = {};



  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();



  function sectionPhotoCount(sectionId, config) {

    return config.count || DEFAULT_PHOTOS_PER_SECTION;

  }



  function photoAlt(sectionId, index, config) {
    return (
      config?.alts?.[index - 1] ||
      `${config?.label || "Gallery"} at Celia Infants Montessori School`
    );
  }

  function buildPhotoCell(sectionId, index, config) {
    const filename = `${sectionId}-${index}.jpg`;
    const src = SEEDED_IMAGES[`${sectionId}-${index}`] || `images/gallery/${filename}`;
    const alt = photoAlt(sectionId, index, config);
    const cell = document.createElement("figure");
    cell.className = "gallery-photo";
    cell.dataset.filename = filename;
    const imageEl = document.createElement("img");
    imageEl.alt = alt;
    imageEl.decoding = "async";
    imageEl.loading = "eager";
    if (index <= 2 && sectionId === "school-spirit" && "fetchPriority" in imageEl) {
      imageEl.fetchPriority = "high";
    } else if ("fetchPriority" in imageEl) {
      imageEl.fetchPriority = "low";
    }
    imageEl.src = src;
    cell.classList.add("gallery-photo--loaded");
    cell.appendChild(imageEl);
    return cell;
  }



  function initGrids() {

    document.querySelectorAll("[data-gallery]").forEach((grid) => {

      const sectionId = grid.dataset.gallery;

      const config = GALLERY_SECTIONS[sectionId];

      if (!config) return;



      const fragment = document.createDocumentFragment();

      const total = sectionPhotoCount(sectionId, config);

      for (let i = 1; i <= total; i++) {

        fragment.appendChild(buildPhotoCell(sectionId, i, config));

      }

      grid.appendChild(fragment);

    });

  }



  function initGalleryNavScrollHint() {
    const bar = document.getElementById("galleryNavBar");
    const scroll = document.getElementById("galleryNavScroll");
    const hint = document.getElementById("galleryNavHint");
    if (!bar || !scroll) return;

    function update() {
      const canScroll = scroll.scrollWidth > scroll.clientWidth + 6;
      bar.classList.toggle("is-scrollable", canScroll);
      bar.classList.toggle("is-not-scrollable", !canScroll);
      const atEnd = scroll.scrollLeft + scroll.clientWidth >= scroll.scrollWidth - 8;
      bar.classList.toggle("is-at-end", atEnd);
      if (hint) hint.setAttribute("aria-hidden", atEnd || !canScroll ? "true" : "false");
    }

    update();
    scroll.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    if (hint) {
      hint.style.cursor = "pointer";
      hint.addEventListener("click", () => {
        if (!bar.classList.contains("is-scrollable")) return;
        scroll.scrollBy({ left: Math.min(160, scroll.clientWidth * 0.6), behavior: "smooth" });
      });
    }
  }



  function initReveal() {

    const revealEls = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

      const observer = new IntersectionObserver(

        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add("visible");

              observer.unobserve(entry.target);

            }

          });

        },

        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }

      );

      revealEls.forEach((el) => observer.observe(el));

    } else {

      revealEls.forEach((el) => el.classList.add("visible"));

    }

  }

  function initPhotoFocusEffects() {
    const photos = [...document.querySelectorAll(".gallery-photo")];
    if (!photos.length) return;

    // Touch/click emphasis for mobile and tap interactions.
    photos.forEach((photo) => {
      let touchTimer;
      const setTouched = () => {
        photo.classList.add("is-touched");
        window.clearTimeout(touchTimer);
        touchTimer = window.setTimeout(() => {
          photo.classList.remove("is-touched");
        }, 900);
      };
      photo.addEventListener("pointerdown", setTouched, { passive: true });
      photo.addEventListener("touchstart", setTouched, { passive: true });
      photo.addEventListener("click", setTouched, { passive: true });
    });

    if (!("IntersectionObserver" in window)) {
      photos[0].classList.add("is-in-focus");
      return;
    }

    const focusObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-in-focus", entry.isIntersecting);
        });
      },
      {
        root: null,
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0.12,
      }
    );

    photos.forEach((photo) => focusObserver.observe(photo));
  }



  function initJumpNav() {
    const bar = document.getElementById("galleryNav");
    if (!bar) return;

    const links = [...bar.querySelectorAll(".gallery-nav__link")];
    const sections = links.map((link) => {
      const id = link.getAttribute("href")?.slice(1) || "";
      return { link, id, el: document.getElementById(id) };
    });

    let activeId = sections[0]?.id || "";

    function setActiveId(id) {
      if (!id || id === activeId) return;
      activeId = id;
      links.forEach((link) => {
        const linkId = link.getAttribute("href")?.slice(1);
        link.classList.remove("is-active");
        if (linkId === id) link.classList.add("is-active");
      });
    }

    function syncFromHash() {
      const hash = window.location.hash.slice(1);
      if (hash && sections.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    }

    if ("IntersectionObserver" in window) {
      const navHeight = bar.offsetHeight || 44;
      const headerHeight =
        parseInt(
          getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
          10
        ) || 80;
      const topInset = headerHeight + navHeight + 12;

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          if (!visible.length) return;

          const best = visible.reduce((a, b) => {
            if (b.intersectionRatio > a.intersectionRatio) return b;
            if (b.intersectionRatio === a.intersectionRatio && b.boundingClientRect.top < a.boundingClientRect.top) {
              return b;
            }
            return a;
          });

          setActiveId(best.target.id);
        },
        {
          root: null,
          rootMargin: `-${topInset}px 0px -50% 0px`,
          threshold: [0, 0.12, 0.25, 0.4],
        }
      );

      sections.forEach((item) => {
        if (item.el) observer.observe(item.el);
      });
    }

    links.forEach((link) => {
      link.addEventListener("click", () => {
        const id = link.getAttribute("href")?.slice(1);
        if (id) setActiveId(id);
      });
    });

    window.addEventListener("hashchange", syncFromHash);
    syncFromHash();
    if (!window.location.hash) setActiveId(sections[0]?.id);
  }



  initGrids();

  initPhotoFocusEffects();

  initReveal();

  initJumpNav();

  initGalleryNavScrollHint();

})();


