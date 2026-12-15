SITE = 'https://aawoodfloorsinc.com'
BIZ_ID = SITE + '/#business'

def local_ld(path, name_suffix, state_or_list, desc):
    area = [{"@type": "State", "name": s} for s in state_or_list]
    return [{"@type": "HomeAndConstructionBusiness", "@id": BIZ_ID, "name": "A&A Wood Flooring, Inc.",
             "url": SITE + "/", "telephone": "+1-917-930-4105", "priceRange": "$$", "logo": SITE + "/assets/logo.png",
             "image": SITE + "/assets/imagenes/Unknown--.jpg",
             "address": {"@type": "PostalAddress", "addressLocality": "Meriden", "addressRegion": "CT", "addressCountry": "US"},
             "areaServed": area if len(area) > 1 else area[0], "description": desc},
            {"@type": "WebPage", "@id": SITE + path, "url": SITE + path, "name": name_suffix, "about": {"@id": BIZ_ID}}]

def service_ld(path, name, stype, areas, desc):
    return [{"@type": "Service", "@id": SITE + path + "#service", "name": name, "serviceType": stype,
             "provider": {"@type": "HomeAndConstructionBusiness", "@id": BIZ_ID, "name": "A&A Wood Flooring, Inc.", "url": SITE + "/",
                          "telephone": "+1-917-930-4105",
                          "address": {"@type": "PostalAddress", "addressLocality": "Meriden", "addressRegion": "CT", "addressCountry": "US"}},
             "areaServed": areas, "url": SITE + path, "description": desc,
             "offers": {"@type": "Offer", "name": "Free on-site estimate", "price": "0", "priceCurrency": "USD"}}]

HOME = ('Home', '/'); LOCS = ('Locations', '/locations/')

# ---------------------------------------------------------------- LOCATIONS
LOC_INDEX = dict(
    path='/locations/', og='/assets/pages/loc-ct.webp',
    title='Service Areas in New York, New Jersey &amp; Connecticut | A&amp;A Wood Flooring, Inc.',
    desc='A&amp;A Wood Flooring, Inc. provides on-site hardwood installation, dustless sanding and refinishing across New York, New Jersey and Connecticut, based in Meriden, CT.',
    crumbs=[HOME, ('Locations', None)], kicker='Verified regional coverage',
    h1='Our Service Areas in <span class="red-tx">New York, New Jersey &amp; Connecticut</span>',
    lead='A&amp;A Wood Flooring, Inc. provides comprehensive on-site flooring services across the Tri-State area. Our crews travel directly to your property with wood species samples, stain swatches, and moisture diagnostic tools.',
    cta='Book Free Consultation',
    ld_extra=local_ld('/locations/', 'Service Areas', ['New York', 'New Jersey', 'Connecticut'],
                      'Hardwood flooring installation, dustless sanding and refinishing across New York, New Jersey and Connecticut, based in Meriden, CT.'),
    sections=[('raw', '''<section class="pg-sec">
  <div class="wrap">
    <div class="pg-grid three regions">
      <article class="pg-region">
        <a class="pg-region-img" href="/locations/new-york/"><img src="/assets/pages/loc-ny.webp" alt="Finished hardwood floor with city views" loading="lazy" width="600" height="420"></a>
        <span class="kicker"><i class="dot"></i>New York region</span>
        <h2><a href="/locations/new-york/">New York →</a></h2>
        <p>Full residential and commercial coverage across New York City (Manhattan, Brooklyn, Queens, Bronx, Staten Island), Westchester County, and Long Island.</p>
        <p class="muted"><b>Key specialties:</b> Co-op/condo compliance, historic brownstone dustless sanding, herringbone installation, acoustic soundproofing.</p>
        <div class="tags"><span>Manhattan</span><span>Brooklyn</span><span>Queens</span><span>Westchester</span><span>Nassau</span><span>Suffolk</span></div>
        <a class="btn-ghost sm" href="/locations/new-york/">View New York details</a>
      </article>
      <article class="pg-region">
        <a class="pg-region-img" href="/locations/new-jersey/"><img src="/assets/pages/loc-nj.webp" alt="Refinished hardwood floor in an open living room" loading="lazy" width="600" height="420"></a>
        <span class="kicker"><i class="dot"></i>New Jersey region</span>
        <h2><a href="/locations/new-jersey/">New Jersey →</a></h2>
        <p>Comprehensive flooring services throughout northern and central New Jersey, including Jersey City, Hoboken, Newark, Bergen, and Essex counties.</p>
        <p class="muted"><b>Key specialties:</b> Waterproof LVP for open-concept homes, wide-plank white oak, staircases, pet-resistant coatings.</p>
        <div class="tags"><span>Hoboken</span><span>Jersey City</span><span>Bergen County</span><span>Essex County</span><span>Hudson County</span><span>Union County</span></div>
        <a class="btn-ghost sm" href="/locations/new-jersey/">View New Jersey details</a>
      </article>
      <article class="pg-region">
        <a class="pg-region-img" href="/locations/connecticut/"><img src="/assets/pages/loc-ct.webp" alt="Glossy refinished hardwood floor" loading="lazy" width="600" height="420"></a>
        <span class="kicker"><i class="dot"></i>Connecticut · operational base</span>
        <h2><a href="/locations/connecticut/">Connecticut →</a></h2>
        <p>Based in Meriden, CT. Serving Fairfield County (Greenwich, Stamford, Westport, Darien), New Haven, and Hartford County.</p>
        <p class="muted"><b>Key specialties:</b> Colonial and historic home restoration, custom geometric inlays, subfloor leveling, engineered hardwood.</p>
        <div class="tags"><span>Meriden (Base)</span><span>Greenwich</span><span>Stamford</span><span>Westport</span><span>New Haven</span><span>Hartford</span></div>
        <a class="btn-ghost sm" href="/locations/connecticut/">View Connecticut details</a>
      </article>
    </div>
  </div>
</section>
''')],
    final=('Schedule an In-Home Estimate in Your Area', 'We arrive with full material samples, stain swatches, and moisture meters for a precise, zero-obligation consultation.', 'Book Free Consultation'),
)

NY = dict(
    path='/locations/new-york/', og='/assets/pages/loc-ny.webp',
    title='Hardwood Flooring Contractor New York | NYC &amp; Westchester | A&amp;A Wood Flooring, Inc.',
    desc='Hardwood flooring contractor for NYC co-ops, condos and brownstones, Westchester and Long Island. HEPA dustless sanding, herringbone and acoustic underlayment.',
    crumbs=[HOME, LOCS, ('New York', None)], kicker='New York State &amp; NYC metro',
    h1='Hardwood Flooring Contractor in <span class="red-tx">New York</span> (NYC &amp; Westchester)',
    lead='From pre-war brownstones in Brooklyn and high-rise co-ops in Manhattan to sprawling estates in Westchester and Long Island, A&amp;A Wood Flooring, Inc. delivers master joinery, 99.97% HEPA dustless sanding, and strict building board compliance.',
    hero_img='/assets/pages/loc-ny.webp', hero_alt='Finished hardwood floor in a bright apartment with city views',
    cta='Request New York Estimate',
    ld_extra=local_ld('/locations/new-york/', 'New York Service Area', ['New York'],
                      'Hardwood flooring installation, HEPA dustless sanding and restoration for NYC co-ops, condos, brownstones, Westchester and Long Island.'),
    sections=[
        ('cards', 'New York specialties', 'Engineered for NYC Co-ops, Condos &amp; Historic Brownstones',
         'Navigating New York flooring projects requires specialized licensing, acoustic sound insulation, and clean air protocols.',
         [('Co-op &amp; Condo COI Insurance', 'We supply comprehensive Certificates of Insurance naming property managers, landlords, and building boards as additional insured ($1M / $2M limits) to satisfy strict NYC management requirements.', '📜'),
          ('HEPA Dustless Sanding in Apartments', 'Our dual-motor HEPA containment vacuums capture 99.97% of airborne wood dust directly at the machine head, preventing particles from entering building HVAC ducts or adjacent units.', '✨'),
          ('Acoustic Soundproofing Underlayment', 'Compliance with NYC building code and co-op acoustic regulations. We install certified high IIC and STC acoustic cork and rubber underlayments under engineered wood and LVP.', '🔇'),
          ('Historic Brownstone Restoration', 'Careful preservation of original antique heart pine, white oak, and red oak boards. We weave replacement boards seamlessly to match original grain, age, and natural patina.', '🏛️')]),
        ('projects', 'Project highlights', 'Recent flooring installations across New York', [
            dict(img='/assets/project-herringbone.jpg', alt='Custom herringbone floor in a living space', tag='Westchester County, NY', h3='Custom White Oak Herringbone', p='Full luxury living room installation with double perimeter walnut inlays in Westchester, NY.'),
            dict(img='/assets/project-sanding.jpg', alt='Brownstone dustless sanding and dark walnut refinish', tag='Brooklyn Heights, NY', h3='Historic Brownstone Sanding &amp; Dark Walnut', p='Century-old Red Oak restored with HEPA dust control and ultra-matte low-VOC protective finish.'),
            dict(img='/assets/project-scandinavian.jpg', alt='Natural oak engineered flooring in a high-rise', tag='Manhattan, NY', h3='Scandinavian Natural Oak in Luxury High-Rise', p='Wire-brushed engineered white oak with soundproofing underlayment approved by condominium board.')]),
    ],
    faq_kicker='New York FAQs', faq_h2='Frequently asked questions about New York flooring',
    faqs=[('Do you provide Certificates of Insurance (COI) for NYC building management?', 'Yes. We frequently work with major NYC managing agents (Douglas Elliman, FirstService, AKAM, Brown Harris Stevens). We provide compliant COIs with primary non-contributory wording and waiver of subrogation within 24 hours of project scheduling.'),
          ('Can you perform dustless sanding in an occupied apartment?', 'Yes. Because our machinery connects directly to high-capacity HEPA containment extractors, airborne dust is virtually eliminated. Combined with our low-odor, low-VOC Bona waterborne sealers, you do not have to vacate your building during standard refinishing.'),
          ('What areas of New York do you travel to for free estimates?', 'We travel throughout Manhattan, Brooklyn, Queens, Bronx, Staten Island, Westchester County (Yonkers, White Plains, New Rochelle, Scarsdale), and Long Island (Nassau &amp; Suffolk counties).')],
    final=('Ready for a Free In-Home Estimate in New York?', 'Contact our master estimators today. We bring physical samples, stain boards, and moisture testing tools directly to your home.', 'Book Your NY Estimate'),
)

NJ = dict(
    path='/locations/new-jersey/', og='/assets/pages/loc-nj.webp',
    title='Hardwood Flooring Contractor New Jersey | Jersey City &amp; Hoboken | A&amp;A Wood Flooring, Inc.',
    desc='Hardwood and waterproof vinyl flooring in New Jersey: Jersey City, Hoboken, Bergen, Essex, Union and Morris counties. Dustless refinishing and free estimates.',
    crumbs=[HOME, LOCS, ('New Jersey', None)], kicker='New Jersey service area',
    h1='Hardwood Flooring Contractor in <span class="red-tx">New Jersey</span> (Jersey City, Hoboken &amp; Suburbs)',
    lead='From modern high-rise condos along the Hudson River waterfront to classic family estates across Bergen, Essex, Union, and Morris counties, A&amp;A Wood Flooring, Inc. installs premium solid hardwood, waterproof luxury vinyl, and dustless refinishing.',
    hero_img='/assets/pages/loc-nj.webp', hero_alt='Refinished hardwood floor in an open living room and kitchen',
    cta='Request New Jersey Estimate',
    ld_extra=local_ld('/locations/new-jersey/', 'New Jersey Service Area', ['New Jersey'],
                      'Hardwood flooring, waterproof luxury vinyl plank and dustless refinishing across northern and central New Jersey.'),
    sections=[
        ('cards', 'New Jersey expertise', 'Designed for suburban homes &amp; urban waterfront condos',
         'Whether you need pet-proof waterproof vinyl plank or custom wide-plank white oak, our artisan team provides complete turn-key installation.',
         [('100% Waterproof Rigid Core LVP', 'Ideal for busy New Jersey households with dogs, children, and basements. Our SPC luxury vinyl plank features a 20mil+ commercial wear layer and built-in acoustic underlayment.', '💧'),
          ('Wide-Plank European White Oak', 'The standard of modern New Jersey home design. 7-inch to 9-inch wide planks with wire-brushed texture and ultra-matte commercial polyurethane that resists scratching.', '🪵'),
          ('Staircases &amp; Open-Concept Trims', 'Custom hardwood stair treads, risers, flush nosings, shoe molding, and matching transitions that tie your entire multi-story residence together seamlessly.', '🪜'),
          ('Dustless Sanding for Occupied Homes', 'Our HEPA dust containment captures 99.97% of dust particles. Refinish your existing oak floors without covering every dish or vacating your home for days.', '✨')]),
        ('projects', 'Project highlights', 'Recent flooring installations across New Jersey', [
            dict(img='/assets/project-lvp.jpg', alt='Open concept luxury vinyl plank installation', tag='Hoboken, NJ', h3='Open-Concept Waterproof Vinyl (LVP)', p='Multi-room 2-bedroom condominium installation with rigid core SPC and silent soundproof underlayment.'),
            dict(img='/assets/project-luxury.jpg', alt='Double herringbone with border inlay in a foyer', tag='Short Hills, NJ', h3='Grand Entrance Double Herringbone', p='Rift and quartered White Oak with brass transitions and laser-cut border inlays in an executive estate foyer.'),
            dict(img='/assets/project-repairs.jpg', alt='Precision wood floor repair', tag='Montclair, NJ', h3='Antique Floor Restoration &amp; Board Weaving', p='Replaced water-damaged boards in a historic Victorian residence, perfectly matching the original patina.')]),
    ],
    faq_kicker='New Jersey FAQs', faq_h2='Common questions about New Jersey flooring installations',
    faqs=[('Is luxury vinyl plank or solid hardwood better for busy NJ homes with pets?', 'If 100% waterproof protection against pet accidents and zero claw scratching is your top priority, rigid core LVP is an outstanding choice. However, if long-term home value and timeless beauty are paramount, solid or engineered White Oak finished with commercial-grade Bona Traffic HD delivers unbeatable durability that can be sanded and refinished multiple times.'),
          ('Do you work in Hoboken brownstones and Jersey City waterfront towers?', 'Yes. We regularly install in Hudson County urban high-rises and historic walk-up brownstones. We coordinate elevator bookings, floor protection in common hallways, and provide all necessary insurance documentation required by building management.'),
          ('Which New Jersey counties are covered by your free on-site estimate?', 'We provide complimentary in-home estimates throughout Bergen, Essex, Hudson, Union, Passaic, Morris, and Middlesex counties.')],
    final=('Schedule a Free Consultation in New Jersey', 'Our master estimator arrives with full material samples, wood species swatches, and electronic diagnostic tools.', 'Book Your NJ Estimate'),
)

CT = dict(
    path='/locations/connecticut/', og='/assets/pages/loc-ct.webp',
    title='Hardwood Flooring Contractor Connecticut | Meriden &amp; Fairfield County | A&amp;A Wood Flooring, Inc.',
    desc='Local Connecticut hardwood flooring contractor based in Meriden, CT. Herringbone, dustless floor sanding and wide-plank oak across Greenwich, Stamford, New Haven &amp; Hartford.',
    crumbs=[HOME, LOCS, ('Connecticut', None)], kicker='Connecticut operational base (Meriden, CT)',
    h1='Hardwood Flooring Contractor in <span class="red-tx">Connecticut</span> (Meriden Base &amp; Fairfield County)',
    lead='Proudly based in Meriden, Connecticut, A&amp;A Wood Flooring, Inc. serves homeowners and general contractors throughout Fairfield County (Greenwich, Stamford, Westport, Darien), New Haven, and Hartford with master wood joinery, dustless HEPA restoration, and premium installations.',
    hero_img='/assets/pages/loc-ct.webp', hero_alt='Glossy refinished hardwood floor in a bright room',
    cta='Request Connecticut Estimate',
    ld_extra=local_ld('/locations/connecticut/', 'Connecticut Service Area', ['Connecticut'],
                      'Locally based in Meriden, CT. Premium hardwood installation, dustless sanding and luxury vinyl plank across Fairfield, New Haven and Hartford counties.'),
    sections=[
        ('cards', 'Connecticut expertise', 'Historic New England homes, modern estates &amp; shoreline properties',
         'We blend old-world artisan woodworking techniques with modern dust containment and commercial-grade low-VOC coatings.',
         [('Historic New England Floor Restoration', 'Specialized restoration for antique colonial homes. We carefully level sagging subfloors, secure loose joists to eliminate squeaks, and repair wide-plank heart pine and quarter-sawn oak.', '🏛️'),
          ('Luxury White Oak &amp; French Herringbone', 'Architectural installations for luxury homes in Greenwich, Westport, and Darien. Precision-cut herringbone and chevron with flawless perimeter borders and brass threshold details.', '🪵'),
          ('Shoreline &amp; Moisture-Resistant Solutions', 'Long Island Sound shoreline homes experience extreme humidity swings. We conduct rigorous subfloor moisture mapping and install engineered hardwood and waterproof SPC vinyl with vapor barriers.', '🌊'),
          ('HEPA Dustless Sanding &amp; Eco-Finishes', 'Breathe easy during your renovation. Our 99.97% HEPA dust extraction system and low-VOC Bona waterborne sealers keep your home environment safe and odor-free.', '✨')]),
        ('projects', 'Project highlights', 'Recent flooring projects completed across Connecticut', [
            dict(img='/assets/project-hardwood.jpg', alt='Wide-plank white oak floor', tag='Greenwich, CT', h3='Modern Minimalist Wide-Plank White Oak', p='7-inch European White Oak planks with custom Nordic natural stain in an executive Greenwich estate.'),
            dict(img='/assets/project-repairs.jpg', alt='Seamless water damage floor repair', tag='Stamford, CT', h3='Seamless Water Damage Board Weaving', p='Heart pine and red oak planks interwoven with invisible seams following minor plumbing leak.'),
            dict(img='/assets/project-staining.jpg', alt='Waterproof luxury vinyl in a modern kitchen', tag='Fairfield, CT', h3='Shoreline Kitchen &amp; Dining Waterproof LVP', p='Coastal Driftwood rigid core vinyl with zero-expansion perimeter seals and acoustic underlayment.')]),
    ],
    faq_kicker='Connecticut FAQs', faq_h2='Frequently asked questions about Connecticut flooring projects',
    faqs=[('Where is A&amp;A Wood Flooring based in Connecticut?', 'We are proud to maintain our central operational base in Meriden, CT. From this central location, our mobile estimator vans and artisan installation crews readily travel across Fairfield County, New Haven, Hartford, and throughout the entire state.'),
          ('Can you restore antique 100-year-old floors in historic colonial homes?', 'Yes. Preserving historical wood character is one of our master specialties. We use controlled sanding methods that remove old shellac and polyurethane while preserving the original wood thickness and unique historic patina.'),
          ('Which Connecticut towns do you visit for complimentary estimates?', 'We travel without travel fees to Meriden, Greenwich, Stamford, Norwalk, Westport, Darien, New Canaan, Wilton, Fairfield, Trumbull, Bridgeport, New Haven, Cheshire, Wallingford, Hartford, and surrounding communities.')],
    final=('Schedule an In-Home Consultation in Connecticut', 'Contact our local team today. We bring physical samples, stain swatches, and moisture meters directly to your property.', 'Book Your Connecticut Estimate'),
)

LOCATIONS = [LOC_INDEX, NY, NJ, CT]

# ---------------------------------------------------------------- SERVICE LANDING PAGES
REFINISH = dict(
    path='/hardwood-floor-refinishing-meriden-ct/', og='/assets/pages/refinish-hero.webp',
    title='Hardwood Floor Refinishing in Meriden, CT | A&amp;A Wood Flooring, Inc.',
    desc='Hardwood floor refinishing in Meriden, CT: HEPA dustless sanding, DuraSeal stain tested on your floor and low-VOC Bona finishes. Free on-site estimate.',
    crumbs=[HOME, ('Floor Refinishing in Meriden, CT', None)], kicker='Meriden, CT · our home base',
    h1='Hardwood Floor Refinishing in <span class="red-tx">Meriden, CT</span>',
    lead='A&amp;A Wood Flooring, Inc. is based in Meriden, Connecticut. We sand, stain and refinish worn hardwood floors with HEPA dust containment and low-VOC waterborne finishes, so your home stays clean and livable during the project.',
    hero_img='/assets/pages/refinish-hero.webp', hero_alt='Freshly refinished glossy hardwood floor in a bright room',
    cta='Get a Free Refinishing Estimate',
    ld_extra=service_ld('/hardwood-floor-refinishing-meriden-ct/', 'Hardwood Floor Refinishing in Meriden, CT', 'Hardwood floor refinishing',
                        [{"@type": "City", "name": "Meriden, CT"}, {"@type": "State", "name": "Connecticut"}],
                        'Sanding, staining and refinishing of hardwood floors with HEPA dust containment and low-VOC waterborne finishes, based in Meriden, CT.'),
    sections=[
        ('cards', 'Why refinish with A&amp;A', 'Your floors, restored without the mess',
         'Refinishing removes the worn top layer of your hardwood and seals it again. Most solid hardwood floors can be refinished several times over their life.',
         [('HEPA dustless sanding', 'Two-stage industrial vacuums with certified 99.97% HEPA filters connect directly to the sanding equipment and capture wood dust at the point of contact.', '✨'),
          ('Stain tested on your floor', 'Choose from 31 DuraSeal stain colors. We spot-test your stain on your own floor before applying it, so the result matches what you picked.', '🎨'),
          ('Low-VOC, pet-friendly finishes', 'We use commercial-grade waterborne finishes such as Bona Traffic HD, GREENGUARD Gold certified for low chemical emissions, with virtually zero odor.', '🌿'),
          ('Deep scratches, pet stains and sun damage', 'Sanding removes deep gouges, pet stains and sun discoloration. Damaged boards can be replaced and woven in to match the original floor.', '🪵')]),
        ('steps', 'How it works', 'From worn to refinished in 4 steps', [
            ('Free on-site estimate', 'An estimator visits your Meriden-area home with stain swatches and moisture tools, measures your rooms and gives you a clear written estimate with no hidden fees.'),
            ('Preparation and dustless sanding', 'We protect the space, repair loose or damaged boards and sand the floor to bare wood with HEPA dust containment.'),
            ('Stain sample and color', 'We apply your chosen DuraSeal stain to a test area first. Once you approve it, we stain the full floor.'),
            ('Protective finish', 'We seal the floor with a low-VOC waterborne finish in your choice of matte, satin or gloss.')]),
        ('projects', 'Our work', 'Recent refinishing results', [
            dict(img='/assets/pages/refinish-1.webp', alt='Refinished hardwood floor next to a kitchen island', h3='Refinished oak in an open kitchen', p='Natural tone with a protective finish that brings back the grain.'),
            dict(img='/assets/pages/refinish-2.webp', alt='Glossy refinished floor in a kitchen with white cabinets', h3='Kitchen and dining area', p='High-traffic areas sanded and sealed for daily use.'),
            dict(img='/assets/pages/refinish-3.webp', alt='Refinished hardwood floor in a living room', h3='Living room refinish', p='Uniform color and a smooth finish across the whole room.')],
         'Real projects by A&amp;A Wood Flooring. See more in our <a href="/#gallery">gallery</a>.'),
    ],
    faq_kicker='Refinishing FAQs', faq_h2='Questions about refinishing hardwood floors in Meriden',
    faqs=[('Do you refinish floors in Meriden and nearby towns?', 'Yes. Our operational base is in Meriden, CT, and we travel across Connecticut, including Wallingford, Cheshire, New Haven, Hartford and Fairfield County, as well as New York and New Jersey.'),
          ('How much dust does refinishing make?', 'Very little. Our sanding equipment connects to two-stage vacuums with certified 99.97% HEPA filters that capture wood dust at the point of contact, protecting your furniture and air ducts.'),
          ('Can I choose a new stain color?', 'Yes. You can choose from 31 DuraSeal stain colors and preview them in the 3D Floor Visualizer on our website. We spot-test the stain on your own floor before applying it.'),
          ('Are the finishes safe for kids and pets?', 'We use commercial-grade waterborne finishes such as Bona Traffic HD, which are GREENGUARD Gold certified for low chemical emissions, cure quickly and resist pet claws and daily wear.'),
          ('Is the estimate really free?', 'Yes. An experienced estimator visits your home, measures your spaces and gives you a clear written estimate with no hidden fees.')],
    final=('Ready to bring your floors back to life?', 'Book a free on-site estimate in Meriden or anywhere in Connecticut, New York or New Jersey.', 'Book My Free Estimate'),
)

HERRING = dict(
    path='/herringbone-floor-installation/', og='/assets/pages/inlay-hero.webp',
    title='Herringbone &amp; Custom Inlay Floor Installation | NY, NJ &amp; CT | A&amp;A Wood Flooring, Inc.',
    desc='Herringbone, chevron and custom border inlay hardwood floor installation in New York, New Jersey and Connecticut. Preview patterns in 3D and get a free estimate.',
    crumbs=[HOME, ('Herringbone &amp; Inlay Installation', None)], kicker='Patterns · borders · inlays',
    h1='Herringbone &amp; Custom <span class="red-tx">Inlay Floor</span> Installation',
    lead='Patterned hardwood floors need precise cuts, tight joints and a perfectly flat subfloor. A&amp;A Wood Flooring, Inc. installs herringbone, chevron, basketweave and custom border inlays across New York, New Jersey and Connecticut.',
    hero_img='/assets/pages/inlay-hero.webp', hero_alt='Hardwood floor with a dark custom border inlay',
    cta='Get a Free Pattern Estimate',
    ld_extra=service_ld('/herringbone-floor-installation/', 'Herringbone and Custom Inlay Floor Installation', 'Patterned hardwood floor installation',
                        [{"@type": "State", "name": "New York"}, {"@type": "State", "name": "New Jersey"}, {"@type": "State", "name": "Connecticut"}],
                        'Installation of herringbone, chevron, basketweave and custom border inlay hardwood floors in New York, New Jersey and Connecticut.'),
    sections=[
        ('cards', 'Pattern options', 'Choose the pattern that fits your home', None,
         [('Herringbone', 'Rectangular boards set at 90 degrees in a zigzag. A classic look for living rooms, foyers and hallways.', '🪵'),
          ('Chevron', 'Boards cut at an angle so the ends meet in a clean V, for a more modern, continuous line.', '📐'),
          ('Basketweave', 'Short boards grouped in alternating squares for a traditional, textured floor.', '🧺'),
          ('Borders &amp; inlays', 'Contrasting perimeter borders and custom inlays that frame a room or define a space.', '🖼️')]),
        ('raw', '''<section class="pg-sec">
  <div class="wrap pg-split">
    <div class="pg-split-img"><img src="/assets/pages/herringbone-3d.webp" alt="3D preview of a herringbone floor in the A&amp;A Floor Visualizer" loading="lazy" width="940" height="660"></div>
    <div>
      <span class="kicker"><i class="dot"></i>Try it first</span>
      <h2>See your <span class="red-tx">pattern in 3D</span> before you decide</h2>
      <p>Our free 3D Floor Visualizer lets you switch between straight plank, herringbone and basketweave, try 31 DuraSeal stain colors and choose a matte, satin or gloss finish.</p>
      <a class="btn-red" href="/#viz">Open the 3D Visualizer</a>
    </div>
  </div>
</section>
'''),
        ('steps', 'Our installation process', 'Precision from subfloor to finish', [
            ('In-home inspection and moisture testing', 'We visit your home with real wood samples and moisture meters, and measure your space with laser precision. The estimate is free.'),
            ('Acclimation and leveling', 'Boards acclimate to your home: usually 5 to 7 days for solid hardwood and 48 to 72 hours for engineered flooring. The subfloor is leveled so the pattern stays tight.'),
            ('Layout and precision cutting', 'We lay out the center line and borders first, then cut and fit every board so joints stay tight across the room.'),
            ('Sanding, stain and finish', 'The floor is sanded with HEPA dust containment, stained in your chosen color and sealed with a low-VOC finish.')]),
        ('projects', 'Our work', 'Border and inlay projects', [
            dict(img='/assets/pages/inlay-hero.webp', alt='Finished floor with a dark perimeter inlay', h3='Perimeter border inlay', p='A dark contrasting border that frames the whole room.'),
            dict(img='/assets/pages/inlay-1.webp', alt='Border inlay during installation', h3='Inlay during installation', p='Borders set first to guide the rest of the floor.'),
            dict(img='/assets/pages/inlay-2.webp', alt='Finished hardwood floor and staircase', h3='Floors and staircase', p='Matching stain carried from the floor to the stairs.')],
         'Real projects by A&amp;A Wood Flooring.'),
    ],
    faq_kicker='Herringbone FAQs', faq_h2='Questions about patterned hardwood floors',
    faqs=[('Where do you install herringbone floors?', 'We install herringbone, chevron and custom inlay floors across New York, New Jersey and Connecticut, from NYC apartments to homes in Fairfield County and our base in Meriden, CT.'),
          ('Can I preview a herringbone floor before installing it?', 'Yes. The 3D Floor Visualizer on our website shows herringbone, straight plank and basketweave patterns with 31 DuraSeal stain colors and three finishes.'),
          ('How long do the boards need to acclimate?', 'Solid hardwood generally needs 5 to 7 days to acclimate to your home. Engineered flooring typically needs 48 to 72 hours. We measure wood and subfloor moisture before installing.'),
          ('Can you add a border or inlay to an existing floor?', 'In many cases, yes. We evaluate your current floor during the free on-site estimate and explain the options for borders and inlays.')],
    final=('Planning a herringbone or inlay floor?', 'Book a free on-site estimate. We bring real wood samples and help you choose the pattern, wood and stain.', 'Book My Free Estimate'),
)

DUSTLESS = dict(
    path='/dustless-floor-sanding-fairfield-county/', og='/assets/pages/dustless-hero.webp',
    title='Dustless Floor Sanding in Fairfield County, CT | A&amp;A Wood Flooring, Inc.',
    desc='Dustless hardwood floor sanding in Fairfield County, CT: Greenwich, Stamford, Westport, Darien and Norwalk. HEPA dust containment and low-VOC finishes.',
    crumbs=[HOME, ('Dustless Sanding in Fairfield County', None)], kicker='Greenwich · Stamford · Westport · Darien',
    h1='Dustless Floor Sanding in <span class="red-tx">Fairfield County, CT</span>',
    lead='Sand and refinish your hardwood floors without filling your home with dust. A&amp;A Wood Flooring, Inc. uses HEPA dust containment and low-VOC finishes for homes across Fairfield County, Connecticut.',
    hero_img='/assets/pages/dustless-hero.webp', hero_alt='Refinished hardwood floor in a bright room with large windows',
    cta='Get a Free Sanding Estimate',
    ld_extra=service_ld('/dustless-floor-sanding-fairfield-county/', 'Dustless Floor Sanding in Fairfield County, CT', 'Dustless hardwood floor sanding',
                        [{"@type": "AdministrativeArea", "name": "Fairfield County, CT"}, {"@type": "State", "name": "Connecticut"}],
                        'HEPA dustless hardwood floor sanding and refinishing in Fairfield County, Connecticut.'),
    sections=[
        ('cards', 'What dustless means', 'Clean air during your floor project', None,
         [('Dust captured at the source', 'Our sanding equipment connects directly to two-stage industrial vacuums with certified 99.97% HEPA filters.', '🌀'),
          ('Furniture and ducts protected', 'Capturing dust at the machine keeps it out of the air, off your furniture and out of your HVAC ducts.', '🛋️'),
          ('Low-odor finishes', 'Waterborne finishes such as Bona Traffic HD are GREENGUARD Gold certified for low chemical emissions and cure quickly.', '🌿'),
          ('Licensed &amp; fully insured', 'We carry commercial liability and workers’ compensation insurance and can provide Certificates of Insurance when needed.', '🛡️')]),
        ('steps', 'How it works', 'Dustless sanding, step by step', [
            ('Free on-site estimate', 'We visit your Fairfield County home, inspect the floor and moisture, and give you a written estimate with no hidden fees.'),
            ('Room protection', 'We prepare the work area and connect every sander to the HEPA containment system.'),
            ('Sanding to bare wood', 'Scratches, stains and old finish are removed while the vacuum captures dust at the point of contact.'),
            ('Stain and seal', 'Optional DuraSeal stain, tested on your floor first, then a low-VOC protective finish.')]),
        ('projects', 'Our work', 'Sanding and refinishing results', [
            dict(img='/assets/pages/dustless-1.webp', alt='Hardwood floor during installation and sanding', h3='Work in progress', p='Boards installed and prepared before sanding and finishing.'),
            dict(img='/assets/pages/dustless-2.webp', alt='Glossy refinished hardwood floor with city views', h3='Clean, bright finish', p='A smooth, even surface after sanding and sealing.'),
            dict(img='/assets/pages/dustless-3.webp', alt='Refinished hardwood floor in a hallway and kitchen', h3='Hallway and kitchen', p='Continuous finish through connected rooms.')],
         'Real projects by A&amp;A Wood Flooring.'),
    ],
    faq_kicker='Dustless sanding FAQs', faq_h2='Questions about dustless floor sanding',
    faqs=[('Which Fairfield County towns do you serve?', 'We travel to Greenwich, Stamford, Norwalk, Westport, Darien, New Canaan, Wilton, Fairfield, Trumbull, Bridgeport and surrounding communities from our base in Meriden, CT.'),
          ('What is HEPA dustless floor sanding?', 'Dustless sanding uses two-stage industrial vacuum units with certified 99.97% HEPA filters connected directly to the sanding equipment. It captures wood dust at the point of contact, keeping your air clean and protecting furniture and ducts.'),
          ('Do I need to leave my home during sanding?', 'Dust is captured at the machine and our waterborne finishes have very low odor. We will explain how to plan around the drying time for your specific project during the estimate.'),
          ('Do you provide Certificates of Insurance?', 'Yes. We carry full commercial liability and workers’ compensation insurance and can provide building-specific Certificates of Insurance.')],
    final=('Want dust-free refinishing in Fairfield County?', 'Book a free on-site estimate and see how clean hardwood floor sanding can be.', 'Book My Free Estimate'),
)

SERVICES = [REFINISH, HERRING, DUSTLESS]
