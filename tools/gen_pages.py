"""Generates the inner pages (Locations + service landing pages) with the new design.
Run from the project root: python3 tools/gen_pages.py"""
import re, json, html, os

SITE = 'https://aawoodfloorsinc.com'
GA = 'G-XELX8PK4M8'
PHONE = '(917) 930-4105'; TEL = '+19179304105'; WA = 'https://wa.me/19179304105'
WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>'
CALL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>'

SERVICE_LINKS = [
    ('/hardwood-floor-refinishing-meriden-ct/', 'Floor Refinishing in Meriden, CT'),
    ('/herringbone-floor-installation/', 'Herringbone &amp; Inlay Installation'),
    ('/dustless-floor-sanding-fairfield-county/', 'Dustless Sanding in Fairfield County'),
]
LOC_LINKS = [('/locations/', 'All Service Areas'), ('/locations/new-york/', 'New York'), ('/locations/new-jersey/', 'New Jersey'), ('/locations/connecticut/', 'Connecticut')]

def e(s): return html.escape(s, quote=True) if '&amp;' not in s else s

def head(p):
    jsonld = json.dumps(p['jsonld'], ensure_ascii=False, indent=2)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="icon" href="/assets/logo.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/logo.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#0b0b0c">
  <title>{p['title']}</title>
  <meta name="description" content="{p['desc']}">
  <link rel="canonical" href="{SITE}{p['path']}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="A&amp;A Wood Flooring, Inc.">
  <meta property="og:title" content="{p['title']}">
  <meta property="og:description" content="{p['desc']}">
  <meta property="og:url" content="{SITE}{p['path']}">
  <meta property="og:image" content="{SITE}{p['og']}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/main.css?v=20261215">
  <link rel="stylesheet" href="/pages.css?v=20261215">
  <script type="application/ld+json">
{jsonld}
  </script>
  <!-- Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id={GA}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){{dataLayer.push(arguments);}}
    gtag('js', new Date());
    gtag('config', '{GA}');
  </script>
</head>
'''

def header(active):
    ov = [('/', 'Home'), ('/#services', 'Services'), ('/#gallery', 'Gallery'), ('/#viz', '3D Visualizer'), ('/#estimator', 'Estimator')]
    ov += [(u, t) for u, t in SERVICE_LINKS] + [('/locations/', 'Locations'), ('/#contact', 'Contact Us')]
    ov_html = '\n'.join(f'      <a href="{u}"><em>{i + 1:02d}</em><span>{t}</span></a>' for i, (u, t) in enumerate(ov))
    return f'''<body class="inner">
<a class="skip" href="#main">Skip to main content</a>
<header class="hdr8 scrolled" id="top">
  <div class="wrap hdr8-in">
    <a class="brand8" href="/" aria-label="A&amp;A Wood Flooring home"><span class="b-ic"><img src="/assets/logo.png" alt="" width="26" height="26"></span><span>A&amp;A WOOD FLOORING</span></a>
    <nav class="nav4 nav8" aria-label="Main">
      <a href="/#services">Services</a>
      <a href="/#gallery">Gallery</a>
      <a href="/locations/"{' aria-current="page"' if active == 'loc' else ''}>Locations</a>
      <a href="/#estimator">Estimator</a>
      <a href="/#contact">Contact Us</a>
    </nav>
    <div class="hdr8-r">
      <a class="dark-pill hide-sm" href="/#contact">Free Quote</a>
      <button class="menu-btn" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span class="mb-lines"><i></i><i></i></span></button>
    </div>
  </div>
</header>
<div class="overlay" id="nav" aria-label="Menu">
  <div class="ov-in wrap">
    <nav class="ov-links">
{ov_html}
    </nav>
    <div class="ov-side">
      <img src="/assets/mascot.webp" alt="" aria-hidden="true">
      <a href="tel:{TEL}">{PHONE}</a>
      <a href="mailto:aawoodflooring22@gmail.com">aawoodflooring22@gmail.com</a>
      <span>Mon–Sat: 7:00 AM – 6:00 PM</span>
    </div>
  </div>
</div>
<main id="main">
'''

def crumbs(items):
    lis = []
    for i, (t, u) in enumerate(items):
        lis.append(f'<li><a href="{u}">{t}</a></li>' if u else f'<li aria-current="page">{t}</li>')
    return '<ol class="crumbs" aria-label="Breadcrumbs">' + ''.join(lis) + '</ol>'

def cta_buttons(label):
    return f'''<div class="pg-cta">
        <a class="btn-red" href="/#contact">{label}</a>
        <a class="btn-ghost" href="tel:{TEL}">{CALL_SVG}<span>Call {PHONE}</span></a>
        <a class="btn-wa" href="{WA}" target="_blank" rel="noopener">{WA_SVG}<span>WhatsApp</span></a>
      </div>'''

def hero(p):
    img = f'<div class="pg-hero-img"><img src="{p["hero_img"]}" alt="{p["hero_alt"]}" width="1400" height="1050" fetchpriority="high"></div>' if p.get('hero_img') else ''
    return f'''<section class="pg-hero{' has-img' if img else ''}">
  <div class="wrap pg-hero-in">
    <div class="pg-hero-txt">
      {crumbs(p['crumbs'])}
      <span class="kicker"><i class="dot"></i>{p['kicker']}</span>
      <h1>{p['h1']}</h1>
      <p class="pg-lead">{p['lead']}</p>
      {cta_buttons(p.get('cta', 'Request a Free Estimate'))}
    </div>
    {img}
  </div>
</section>
'''

def cards_section(kicker, h2, lead, cards, alt=False):
    cs = '\n'.join(f'''      <article class="pg-card">{('<span class="pg-ic">' + c[2] + '</span>') if len(c) > 2 and c[2] else ''}
        <h3>{c[0]}</h3>
        <p>{c[1]}</p>
      </article>''' for c in cards)
    return f'''<section class="pg-sec{' alt' if alt else ''}">
  <div class="wrap">
    <div class="pg-head"><span class="kicker"><i class="dot"></i>{kicker}</span><h2>{h2}</h2>{f'<p>{lead}</p>' if lead else ''}</div>
    <div class="pg-grid">
{cs}
    </div>
  </div>
</section>
'''

def projects_section(kicker, h2, items, note=None):
    cs = '\n'.join(f'''      <article class="pg-proj">
        <div class="pg-proj-img"><img src="{it['img']}" alt="{it['alt']}" loading="lazy" width="600" height="420"></div>
        {f'<small>{it["tag"]}</small>' if it.get('tag') else ''}
        <h3>{it['h3']}</h3>
        <p>{it['p']}</p>
      </article>''' for it in items)
    return f'''<section class="pg-sec alt">
  <div class="wrap">
    <div class="pg-head"><span class="kicker"><i class="dot"></i>{kicker}</span><h2>{h2}</h2>{f'<p>{note}</p>' if note else ''}</div>
    <div class="pg-grid three">
{cs}
    </div>
  </div>
</section>
'''

def steps_section(kicker, h2, steps):
    cs = '\n'.join(f'''      <li><b>{i + 1:02d}</b><div><h3>{s[0]}</h3><p>{s[1]}</p></div></li>''' for i, s in enumerate(steps))
    return f'''<section class="pg-sec">
  <div class="wrap">
    <div class="pg-head"><span class="kicker"><i class="dot"></i>{kicker}</span><h2>{h2}</h2></div>
    <ol class="pg-steps">
{cs}
    </ol>
  </div>
</section>
'''

def faq_section(kicker, h2, faqs):
    cs = '\n'.join(f'''      <details class="pg-faq"><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>''' for q, a in faqs)
    return f'''<section class="pg-sec" id="faq">
  <div class="wrap narrow">
    <div class="pg-head center"><span class="kicker"><i class="dot"></i>{kicker}</span><h2>{h2}</h2></div>
{cs}
  </div>
</section>
'''

def links_section(current):
    def ul(items):
        return ''.join(f'<li><a href="{u}"{" aria-current=page" if u == current else ""}>{t} →</a></li>' for u, t in items)
    return f'''<section class="pg-sec links">
  <div class="wrap pg-links">
    <div><h3>Flooring services</h3><ul>{ul(SERVICE_LINKS)}<li><a href="/#services">All services →</a></li></ul></div>
    <div><h3>Service areas</h3><ul>{ul(LOC_LINKS)}</ul></div>
  </div>
</section>
'''

def final_cta(h2, p, label):
    return f'''<section class="pg-final">
  <div class="wrap pg-final-in">
    <img src="/assets/mascot.webp" alt="" aria-hidden="true" width="220" height="230" loading="lazy">
    <div>
      <h2>{h2}</h2>
      <p>{p}</p>
      {cta_buttons(label)}
    </div>
  </div>
</section>
'''

def footer():
    return f'''</main>
<footer class="ftr">
  <div class="wrap ftr-in">
    <div>
      <a class="brand" href="/"><img src="/assets/logo.png" alt="" width="38" height="38"><span>A&amp;A <i>Wood Flooring</i><small>Inc.</small></span></a>
      <p class="f-tag">Quality • Design • Durability · Licensed &amp; Fully Insured</p>
    </div>
    <div class="f-info">
      <a href="tel:{TEL}">{PHONE}</a><br>
      <a href="mailto:aawoodflooring22@gmail.com">aawoodflooring22@gmail.com</a><br>
      <span>Service Areas: New York, New Jersey &amp; Connecticut (Meriden, CT base)</span><br>
      © 2026 A&amp;A Wood Flooring, Inc.
    </div>
  </div>
  <div class="wrap ftr-by">
    <a class="by-logo" href="tel:+593998662662" data-nolead aria-label="TAT Studio"><img src="/assets/tat-studio.webp" alt="TAT Studio" width="160" height="62" loading="lazy" decoding="async"></a>
    <p><span>Website by</span> <b>TAT Studio</b> · <span>Contact</span>: <a href="tel:+593998662662" data-nolead>0998662662</a> <a class="by-wa" href="https://wa.me/593998662662" target="_blank" rel="noopener" data-nolead aria-label="WhatsApp TAT Studio">{WA_SVG}</a></p>
  </div>
</footer>
<div class="sticky">
  <a class="st-btn wa" href="{WA}" target="_blank" rel="noopener" aria-label="WhatsApp">{WA_SVG}</a>
  <a class="st-btn call" href="tel:{TEL}" aria-label="Call {PHONE}">{CALL_SVG}<span>{PHONE}</span></a>
</div>
<script src="/pages.js?v=20261215" defer></script>
</body>
</html>
'''

BUSINESS = {"@type": "HomeAndConstructionBusiness", "@id": SITE + "/#business", "name": "A&A Wood Flooring, Inc.", "url": SITE + "/",
            "telephone": "+1-917-930-4105", "email": "aawoodflooring22@gmail.com", "image": SITE + "/assets/imagenes/Unknown--.jpg",
            "logo": SITE + "/assets/logo.png",
            "address": {"@type": "PostalAddress", "addressLocality": "Meriden", "addressRegion": "CT", "addressCountry": "US"},
            "areaServed": [{"@type": "State", "name": "New York"}, {"@type": "State", "name": "New Jersey"}, {"@type": "State", "name": "Connecticut"}]}

def plain(s): return re.sub(r'<[^>]+>', '', html.unescape(s))

def breadcrumb_ld(crumbs_, path):
    items = []
    for i, (t, u) in enumerate(crumbs_):
        items.append({"@type": "ListItem", "position": i + 1, "name": plain(t), "item": SITE + (u or path)})
    return {"@type": "BreadcrumbList", "itemListElement": items}

def faq_ld(faqs):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": plain(q), "acceptedAnswer": {"@type": "Answer", "text": plain(a)}} for q, a in faqs]}

def write(path, content):
    out = path.strip('/') + '/index.html'
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w').write(content); print('wrote', out, len(content))

# ======================== LOCATION PAGES (content kept from the previous pages) ========================
from pages_content import LOCATIONS, SERVICES

for p in LOCATIONS + SERVICES:
    graph = [breadcrumb_ld(p['crumbs'], p['path'])]
    if p.get('ld_extra'): graph += p['ld_extra']
    if p.get('faqs'): graph.append(faq_ld(p['faqs']))
    p['jsonld'] = {"@context": "https://schema.org", "@graph": graph}
    body = hero(p)
    for sec in p['sections']:
        kind = sec[0]
        if kind == 'cards': body += cards_section(*sec[1:])
        elif kind == 'projects': body += projects_section(*sec[1:])
        elif kind == 'steps': body += steps_section(*sec[1:])
        elif kind == 'raw': body += sec[1]
    if p.get('faqs'): body += faq_section(p['faq_kicker'], p['faq_h2'], p['faqs'])
    body += final_cta(*p['final'])
    body += links_section(p['path'])
    write(p['path'], head(p) + header('loc' if p['path'].startswith('/locations') else 'svc') + body + footer())
