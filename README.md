# A&A Wood Floors website

Static site (HTML + CSS + JS), no build step or dependencies.

## Files
- `index.html` - home page (English). Language toggle EN/ES translates in place; the page always starts in English.
- `es/index.html` - Spanish page. **Generated**: after editing `index.html` or the ES texts in `main.js`, run `node tools/build-es.mjs` (keeps the Spanish <head>, rebuilds the body in Spanish).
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


## Google reviews (Google Business Profile)
The "What Clients Say on Google" section asks `/api/google-reviews` for the rating, total reviews and up to 5 reviews.
That route is the small Cloudflare Worker in `worker/index.js` (configured in `wrangler.jsonc`); everything else is served as static files.

Until it is configured, the section shows a Google Map of the business with "See all reviews on Google" and "Write a review" buttons.

To turn on the live reviews:
1. Get the Place ID of the Business Profile (starts with `ChIJ...`) and put it in `wrangler.jsonc` → `vars.GOOGLE_PLACE_ID`.
   Also put it in `data-place-id=""` on the `#google-reviews` section of `index.html` and `es/index.html` (used by the "Write a review" button).
2. In Google Cloud: create a project, enable billing, enable **Places API (New)**, create an API key restricted to Places API,
   and set a daily quota cap + budget alert so usage stays in the free monthly tier.
3. Save the key as a Cloudflare secret (never in the code): `npx wrangler secret put GOOGLE_PLACES_KEY`
   (or Cloudflare dashboard → Workers → a-a-wood-floors-inc → Settings → Variables and Secrets → add secret `GOOGLE_PLACES_KEY`).
4. `git push` → Cloudflare redeploys.

Google requires showing each review's author and the Google attribution (already in the design) and does not allow storing reviews, so they are fetched live when the section comes into view.


## SEO & AI search (GEO)
- `sitemap.xml` – pages + 34 images + 20 videos (EN/ES). Update `<lastmod>` when content changes.
- `robots.txt` – allows search engines and AI crawlers (GPTBot, PerplexityBot, ClaudeBot, Google-Extended…).
- `llms.txt` – plain-language business summary for AI assistants. Keep it in sync with phone, services and areas.
- Structured data (JSON-LD in the <head> of both pages): business with geo coordinates, Google Business Profile link, 8 services, FAQ.
- Google Analytics: replace `G-XXXXXXXXXX` in the <head> of `index.html` and `es/index.html` with the real GA4 ID.
