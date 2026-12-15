/**
 * A&A Wood Flooring — Cloudflare Worker
 *
 * Serves the static site (assets) and two small API routes:
 *   GET  /review                -> redirects to the Google review box (QR codes)
 *   GET  /api/google-reviews?lang=en|es
 *   POST /api/estimate   -> emails the free-estimate form to the owner
 *                           through Cloudflare Email Routing (binding SEND_EMAIL)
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
import { EmailMessage } from 'cloudflare:email';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // One canonical address: https://aawoodfloorsinc.com (http and www both redirect 301, keeping path and query)
    if (url.hostname.startsWith('www.') || url.protocol === 'http:') {
      if (url.hostname.startsWith('www.')) url.hostname = url.hostname.slice(4);
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    // Short link for review cards / QR codes: aawoodfloorsinc.com/review -> Google "write a review" box
    if (url.pathname === '/review' || url.pathname === '/review/') {
      const pid = (env.GOOGLE_PLACE_ID || '').trim();
      const dest = pid ? 'https://search.google.com/local/writereview?placeid=' + encodeURIComponent(pid)
                       : 'https://www.google.com/maps?cid=14909581822663816460';
      return Response.redirect(dest, 302);
    }
    if (url.pathname === '/api/google-reviews') return googleReviews(url, env);
    if (url.pathname === '/api/estimate') return estimate(request, env);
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

/* ================= FREE ESTIMATE FORM -> EMAIL ================= */
const FROM = 'web@aawoodfloorsinc.com';
const TO = 'aawoodflooring22@gmail.com';

function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}
function oneLine(v, max) { return clean(v, max).replace(/[\r\n]+/g, ' '); }
function b64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function encWord(str) { return '=?UTF-8?B?' + b64(str) + '?='; }

async function estimate(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);
  const origin = request.headers.get('Origin') || '';
  if (origin && !/^https:\/\/(www\.)?aawoodfloorsinc\.com$/.test(origin)) return json({ ok: false, error: 'origin' }, 403);
  if (!env.SEND_EMAIL) return json({ ok: false, error: 'not-configured' }, 503);

  let d;
  try { d = await request.json(); } catch (e) { return json({ ok: false, error: 'bad-json' }, 400); }
  if (!d || typeof d !== 'object') return json({ ok: false, error: 'bad-json' }, 400);
  if (d.website) return json({ ok: true }); // honeypot: silently ignore bots

  const f = {
    name: oneLine(d.name, 120), phone: oneLine(d.phone, 40), email: oneLine(d.email, 160),
    location: oneLine(d.location, 160), property: oneLine(d.property, 80), service: oneLine(d.service, 120),
    area: oneLine(d.area, 20), notes: clean(d.notes, 3000), lang: d.lang === 'es' ? 'ES' : 'EN'
  };
  if (!f.name || !f.phone || !f.location) return json({ ok: false, error: 'required' }, 400);
  const replyTo = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(f.email) ? f.email : '';

  const text = [
    'New free estimate request from aawoodfloorsinc.com',
    '',
    'Name:      ' + f.name,
    'Phone:     ' + f.phone,
    'Email:     ' + (f.email || 'Not provided'),
    'Location:  ' + f.location,
    'Property:  ' + (f.property || '-'),
    'Service:   ' + (f.service || '-'),
    'Area:      ' + (f.area ? f.area + ' sq ft' : 'Not specified'),
    'Language:  ' + f.lang,
    '',
    'Details:',
    f.notes || 'None',
    '',
    '---',
    'Sent ' + new Date().toUTCString() + ' from the website form.'
  ].join('\r\n');

  const subject = 'New Free Estimate Request - ' + f.name + ' (' + f.location + ')';
  const headers = [
    'From: ' + encWord('A&A Website') + ' <' + FROM + '>',
    'To: <' + TO + '>',
    replyTo ? 'Reply-To: <' + replyTo + '>' : null,
    'Subject: ' + encWord(subject),
    'Date: ' + new Date().toUTCString(),
    'Message-ID: <' + crypto.randomUUID() + '@aawoodfloorsinc.com>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64'
  ].filter(Boolean);
  const body = b64(text).replace(/.{1,76}/g, '$&\r\n');
  const raw = headers.join('\r\n') + '\r\n\r\n' + body;

  try {
    await env.SEND_EMAIL.send(new EmailMessage(FROM, TO, raw));
  } catch (e) {
    console.log('estimate email failed', e && e.message);
    return json({ ok: false, error: 'send' }, 502);
  }
  return json({ ok: true });
}
