# Celia Infants Montessori School — Website

A premium, single-page website for **Celia Infants Montessori School**. Built with HTML, CSS, and vanilla JavaScript — no build step required.

## Preview locally

1. Open `index.html` in your browser (double-click the file), or
2. Run a simple server from this folder:

```bash
npx serve .
```

Then visit `http://localhost:3000`.

## Adding school photos

Place images in the `images/` folder using these exact filenames. They will load automatically and replace the placeholders:

| Filename | Where it appears |
|----------|------------------|
| `hero.jpg` | Hero cover — use at least **1920px wide** (drag your photo into `images/hero.jpg`, then hard-refresh the browser) |
| `home-showcase.jpg` | Large photo below the hero (classroom / community shot) |
| `dreams-confidence.jpg` | Portrait + quote section below the showcase photo |
| `about.jpg` | About section |
| `nido.jpg` | Nido program card |
| `toddler.jpg` | Toddler program card |
| `primary.jpg` | Primary program card |
| `day.jpg` | Daily rhythm section |
| `gallery/{section}-{1-6}.jpg` | Gallery page — see `gallery.html` (e.g. `classroom-1.jpg`, `learning-3.jpg`) |

**Tips:** Use JPG or WebP, at least 1920px wide for `hero.jpg`. Keep file sizes under ~500KB for fast loading.

You can also use `.png` or `.webp` — update paths in `js/main.js` (`IMAGE_MAP`).

## Customize content

- **Contact details:** Edit the address, phone, and email in `index.html` (Contact section).
- **Social links:** Update footer Facebook/Instagram `href` attributes.
- **Copy:** All text is in `index.html` — adjust programs, hours, and testimonials as needed.

## Project structure

```
├── index.html      # Home page
├── gallery.html    # Photo gallery (6 sections)
├── css/styles.css  # Design & layout
├── js/main.js      # Home: animations, image loading, form
├── js/gallery.js   # Gallery: grids and photo loading
├── images/         # Drop school photos here
└── README.md
```

## Next steps (optional)

- Connect the contact form to Formspree, Netlify Forms, or your email service
- Add a favicon/logo image
- Deploy to Netlify, Vercel, or GitHub Pages (free hosting)
