/**
 * A&A Wood Flooring — Cloudflare Worker
 *
 * Serves the static site (assets) and one small API route:
 *   GET /api/google-reviews?lang=en|es
 * which asks the Google Places API (New) for the business rating, total
 * number of reviews and up to 5 reviews, using a secret API key that never
 * reaches the browser.
 *
 * Configuration (Cloudflare):
 *   - GOOGLE_PLACE_ID   -> variable in wrangler.jsonc ("vars")
 *   - GOOGLE_PLACES_KEY -> secret:  npx wrangler secret put GOOGLE_PLACES_KEY
 *
 * Google Maps Platform terms do not allow storing or caching review content,
 * so responses are sent with "no-store" and the page only asks for them when
 * the reviews section scrolls into view. Set a daily quota cap in Google Cloud
 * to stay inside the free monthly usage.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // One canonical address: www.aawoodfloorsinc.com -> aawoodfloorsinc.com (301, keeps path and query)
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4);
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === '/api/google-reviews') return googleReviews(url, env);
    return env.ASSETS.fetch(request);
  }
};

const FIELDS = 'displayName,rating,userRatingCount,googleMapsUri,reviews';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

async function googleReviews(url, env) {
  const key = env.GOOGLE_PLACES_KEY;
  const placeId = (env.GOOGLE_PLACE_ID || '').trim();
  if (!key || !placeId) return json({ configured: false });

  const lang = url.searchParams.get('lang') === 'es' ? 'es' : 'en';
  let res;
  try {
    res = await fetch('https://places.googleapis.com/v1/places/' + encodeURIComponent(placeId) + '?languageCode=' + lang, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS }
    });
  } catch (e) {
    return json({ configured: true, placeId, error: 'network' }, 502);
  }
  if (!res.ok) return json({ configured: true, placeId, error: res.status }, 502);

  const p = await res.json();
  const reviews = (p.reviews || []).map((r) => ({
    rating: r.rating || 0,
    text: (r.text && r.text.text) || (r.originalText && r.originalText.text) || '',
    time: r.relativePublishTimeDescription || '',
    author: (r.authorAttribution && r.authorAttribution.displayName) || 'Google user',
    authorUri: (r.authorAttribution && r.authorAttribution.uri) || '',
    photo: (r.authorAttribution && r.authorAttribution.photoUri) || '',
    reviewUri: r.googleMapsUri || ''
  }));

  return json({
    configured: true,
    placeId,
    name: (p.displayName && p.displayName.text) || '',
    rating: p.rating || null,
    count: p.userRatingCount || 0,
    mapsUri: p.googleMapsUri || '',
    reviews
  });
}
