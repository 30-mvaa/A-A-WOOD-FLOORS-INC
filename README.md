# A&A Wood Floors website

Static site (HTML + CSS + JS), no build step or dependencies.

## Files
- `index.html` - home page (English). Language toggle EN/ES translates in place; the page always starts in English.
- `es/index.html` - same page, starts in Spanish (for the /es/ URL and hreflang).
- `main.css` - styles of the current design (red/black/white from the logo).
- `main.js` - translations (EN/ES), photo & video gallery, before/after slider, projects scroller, 3D floor visualizer, estimator, contact form (FormSubmit + WhatsApp).
- `styles.css` / `script.js` - used by the `/locations/` pages and `404.html`.
- `assets/mascot.webp` - optimized mascot (original: `assets/beaver.webp`).
- `assets/imagenes/` - project photos · `assets/videos/` - project videos · `assets/videos/posters/` - video thumbnails.

To add photos or videos to the gallery, put the file in `assets/imagenes/` or `assets/videos/` and add a line to the `PHOTOS` or `VIDEOS` list at the top of `main.js`.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder.

## Deploy
Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, cPanel/FTP).

## Things to customize
- Estimator price ranges: `data-r="4,7"` on each estimator button in `index.html` and `es/index.html` (price per sq ft, min,max).
- Contact form: sends to aawoodflooring22@gmail.com through FormSubmit (the first submission sends a confirmation email you must accept once).
