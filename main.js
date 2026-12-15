/* A&A Wood Flooring — Design 3
   Mascot hero with parallax, interactive services, video studio + photo wall,
   live estimator, carousel. Always starts in English (EN/ES toggle). */
(function () {
  'use strict';
  var ASSETS = (document.documentElement.getAttribute('data-base') || '') + 'assets/';

  var PHOTOS = [
    { f: 'Unknown--.jpg',      cats: ['finished'],             size: 'wide', en: 'Custom border inlay, finished', es: 'Borde decorativo terminado' },
    { f: 'Unknown-7.jpg',      cats: ['finished'],             size: ''    , en: 'Wide-plank hardwood with city views', es: 'Madera de tabla ancha con vista a la ciudad' },
    { f: 'Unknown-.jpg',       cats: ['progress'],             size: '',     en: 'Border inlay during installation', es: 'Instalación del borde decorativo' },
    { f: 'Unknown3.jpg',       cats: ['finished'],             size: ''    , en: 'Refinished kitchen floor', es: 'Piso de cocina restaurado' },
    { f: 'Unknown-8.jpg',      cats: ['finished'],             size: '',     en: 'Natural oak, high-rise apartment', es: 'Roble natural en apartamento' },
    { f: 'Unknown.jpg',        cats: ['finished', 'stairs'],   size: 'wide', en: 'Staircase and dark-stained oak', es: 'Escalera y roble con tinte oscuro' },
    { f: 'Unknown-4.jpg',      cats: ['progress', 'stairs'],   size: '',     en: 'Fitting new stair treads', es: 'Colocando peldaños nuevos' },
    { f: 'Unknown2.jpg',       cats: ['finished'],             size: '',     en: 'Pine floor, gloss finish', es: 'Piso de pino con acabado brillante' },
    { f: 'Unknown-9.jpg',      cats: ['finished'],             size: ''    , en: 'Bright living room, satin finish', es: 'Sala luminosa con acabado satinado' },
    { f: 'Unknown-2.jpg',      cats: ['finished'],             size: 'wide', en: 'Open dining area', es: 'Área de comedor abierta' },
    { f: 'Unknown1.jpg',       cats: ['finished'],             size: '',     en: 'Kitchen and hallway refinish', es: 'Cocina y pasillo restaurados' },
    { f: 'Unknown-3.jpg',      cats: ['progress', 'stairs'],   size: '',     en: 'Stairs rebuild in progress', es: 'Renovación de escalera en proceso' },
    { f: 'termininado1.jpg',   cats: ['finished'],             size: ''    , en: 'Finished hallway into kitchen', es: 'Pasillo terminado hacia la cocina' },
    { f: 'Unknown-5.jpg',      cats: ['progress', 'stairs'],   size: '',     en: 'New oak stairs, ready for finish', es: 'Escalera de roble lista para acabado' },
    { f: 'Unknown-6.jpg',      cats: ['progress'],             size: '',     en: 'New hardwood going down', es: 'Instalando madera nueva' }
  ];

  var VIDEOS = [
    { f: 'Unknown.mp4',    d: '1:59', en: 'Full project walkthrough',      es: 'Recorrido completo del proyecto' },
    { f: 'Unknown-4.mp4',  d: '0:45', en: 'High-rise apartment, finished', es: 'Apartamento terminado' },
    { f: 'Unknown-11.mp4', d: '0:13', en: 'Glossy finish reveal',          es: 'Resultado del acabado brillante' },
    { f: 'Unknown-6.mp4',  d: '0:33', en: 'Refinishing old pine boards',   es: 'Restaurando tablas de pino' },
    { f: 'Unknown-5.mp4',  d: '0:15', en: 'Sanding next to the windows',   es: 'Lijado junto a los ventanales' },
    { f: 'Unknown-3.mp4',  d: '0:59', en: 'Apartment floor tour',          es: 'Recorrido por el apartamento' },
    { f: 'Unknown-7.mp4',  d: '0:59', en: 'Finished pine living room',     es: 'Sala de pino terminada' },
    { f: 'Unknown-10.mp4', d: '0:28', en: 'Hallway after refinish',        es: 'Pasillo después de restaurar' },
    { f: 'Unknown-8.mp4',  d: '0:41', en: 'Bare wood, ready to stain',     es: 'Madera lijada lista para tinte' },
    { f: 'Unknown-9.mp4',  d: '0:25', en: 'Applying stain by hand',        es: 'Aplicando tinte a mano' }
  ];

  /* ================= SERVICES (from the original site) ================= */
  var SERVICES = [
    { img: 'Unknown-7.jpg', tag: { en: 'POPULAR', es: 'POPULAR' },
      en: ['Hardwood Flooring', 'Premium solid, engineered, and pre-finished wood in select White Oak, Red Oak, American Walnut, Hard Maple, and Hickory.', 'Request Hardwood Quote →'],
      es: ['Pisos de Madera', 'Madera sólida, de ingeniería y prefinished de primera en Roble Blanco, Roble Rojo, Nogal Americano, Arce Duro y Hickory.', 'Cotizar Pisos de Madera →'] },
    { img: 'Unknown--.jpg', tag: { en: 'SPECIALTY', es: 'ESPECIALIDAD' },
      en: ['Herringbone & Custom Patterns', 'French herringbone, chevron geometry, basketweave, and custom perimeter borders with contrasting wood and brass inlays.', 'Explore Custom Patterns →'],
      es: ['Espiga y Diseños a Medida', 'Espiga francesa, chevron, tejido de cesta y bordes perimetrales personalizados con maderas de contraste e incrustaciones de latón.', 'Ver Diseños a Medida →'] },
    { img: 'Unknown2.jpg', tag: { en: 'HEPA DUSTLESS', es: 'SIN POLVO HEPA' },
      en: ['Floor Sanding & Refinishing', '99.97% HEPA dustless containment sanding. We remove deep gouges, pet stains, and sun discoloration without filling your home with airborne dust.', 'Book Dustless Sanding →'],
      es: ['Lijado y Restauración', 'Lijado con contención HEPA 99.97% sin polvo. Eliminamos rayones profundos, manchas de mascotas y decoloración solar sin llenar tu casa de polvo.', 'Reservar Lijado sin Polvo →'] },
    { img: 'Unknown-9.jpg', tag: { en: '', es: '' },
      en: ['Luxury Vinyl Plank (LVP)', '100% waterproof rigid core SPC & WPC flooring with commercial 20mil+ ceramic bead wear layers and integrated acoustic underlayments.', 'Inquire About LVP →'],
      es: ['Vinilo de Lujo (LVP)', 'Pisos SPC y WPC de núcleo rígido 100% impermeables, con capa de desgaste comercial de 20mil+ y base acústica integrada.', 'Consultar sobre LVP →'] },
    { img: 'Unknown-6.jpg', tag: { en: '', es: '' },
      en: ['Hardwood Floor Repairs', 'Board weaving for water-damaged sections, subfloor laser leveling, squeak elimination, and seamless board replacement matched to existing patina.', 'Schedule Floor Repair →'],
      es: ['Reparación de Pisos de Madera', 'Entretejido de tablas en zonas dañadas por agua, nivelación láser del subsuelo, eliminación de crujidos y reemplazo invisible de tablas.', 'Agendar Reparación →'] },
    { img: 'Unknown1.jpg', tag: { en: '', es: '' },
      en: ['Screen, Buff & Recoat', 'Revitalize dull floors and restore protective polyurethane coatings without aggressive sanding down to bare wood.', 'Learn About Buffing →'],
      es: ['Pulido y Recapa', 'Revitaliza pisos opacos y renueva la capa protectora de poliuretano sin lijar hasta la madera desnuda.', 'Conocer el Pulido →'] },
    { img: 'Unknown.jpg', tag: { en: '', es: '' },
      en: ['Custom On-Floor Staining', 'Direct on-floor color sampling in your natural interior lighting: Nordic Natural, Weathered Oak, Provincial, Jacobean, and Rich Ebony.', 'View Color Options →'],
      es: ['Tintes Personalizados', 'Muestras de color directamente en tu piso y con tu luz natural: Nordic Natural, Weathered Oak, Provincial, Jacobean y Rich Ebony.', 'Ver Opciones de Color →'] },
    { img: 'Unknown-5.jpg', tag: { en: '', es: '' },
      en: ['Staircases, Trim & Moldings', 'Matching hardwood stair treads, risers, flush bullnose transitions, shoe molding, baseboards, and sound-dampening acoustic headers.', 'Request Staircase Quote →'],
      es: ['Escaleras, Molduras y Zócalos', 'Peldaños y contrahuellas de madera a juego, transiciones bullnose, molduras, zócalos y cabezales acústicos.', 'Cotizar Escaleras →'] }
  ];

  /* ================= WHY A&A (benefits / credentials / promise) ================= */
  var IC = {
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4Z"/>',
    ruler: '<path d="M3 17 17 3l4 4L7 21Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h2M3 10h18"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    shield: '<path d="M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
    wood: '<path d="M4 7h16M4 12h16M4 17h16M9 7v5M15 12v5"/>',
    crew: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 5.5 2 5.5 5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    hand: '<path d="M7 11V5a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L3 14a2 2 0 0 1 3.4-2L8 14"/>'
  };
  var WHY = {
    benefits: [
      ['tools', 'Professional Workmanship', 'Over a decade of artisan experience. Every cut, joint, and transition is executed with pride and tight tolerances.', 'Trabajo Profesional', 'Más de una década de experiencia artesanal. Cada corte, unión y transición se ejecuta con orgullo y precisión.'],
      ['ruler', 'Attention to Detail', 'Laser-guided subfloor leveling, exact expansion gaps, and micro-sanding with zero swirl marks.', 'Atención al Detalle', 'Nivelación láser del subsuelo, juntas de expansión exactas y micro-lijado sin marcas circulares.'],
      ['wallet', 'Personalized Solutions', 'Tailored options for every budget, from exotic imported hardwoods to high-durability luxury vinyl.', 'Soluciones Personalizadas', 'Opciones para cada presupuesto, desde maderas importadas exóticas hasta vinilo de lujo de alta durabilidad.'],
      ['check', 'Satisfaction Guaranteed', 'We personally walk every square foot with you before concluding any project to ensure 100% satisfaction.', 'Satisfacción Garantizada', 'Recorremos contigo cada metro antes de terminar cualquier proyecto para asegurar tu 100% de satisfacción.']
    ],
    credentials: [
      ['shield', 'Full Licensing & Insurance', 'Residential and commercial licensing with full liability and workers’ compensation coverage in NY, NJ & CT.', 'Licencia y Seguro Completo', 'Licencia residencial y comercial con seguro de responsabilidad civil y compensación laboral en NY, NJ y CT.'],
      ['wood', 'Wood Species Consultation', 'In-home consultations and tactile sampling so you choose the right wood grade, grain, and finish with confidence.', 'Asesoría de Maderas', 'Consultas a domicilio con muestras reales para que elijas el grado, la veta y el acabado con confianza.'],
      ['leaf', 'Dust-Controlled & Low-VOC', 'HEPA dustless sanding units and eco-friendly, non-toxic, low-VOC protective coatings for a safe indoor environment.', 'Sin Polvo y Bajo en VOC', 'Lijadoras HEPA sin polvo y recubrimientos ecológicos, no tóxicos y bajos en VOC para un hogar seguro.'],
      ['crew', 'Dedicated Artisan Crews', 'Polite, certified, background-checked craftsmen who treat your property with the utmost respect.', 'Equipos Artesanos Dedicados', 'Artesanos amables, certificados y verificados que tratan tu propiedad con el máximo respeto.']
    ],
    promise: [
      ['search', 'Inspect Every Detail', 'Examine grain alignment, transitions, shoe moldings, and joint consistency across all rooms.', 'Revisa Cada Detalle', 'Examina la alineación de la veta, transiciones, molduras y uniones en todos los cuartos.'],
      ['ruler', 'Verify Against Specs', 'Confirm the final floor meets the exact species grade, stain tone, and sheen level agreed upon.', 'Verifica lo Acordado', 'Confirma que el piso final cumple con la especie, el tono de tinte y el nivel de brillo acordados.'],
      ['hand', 'Final Sign-Off', 'Payment is finalized only when you are completely satisfied with the craftsmanship and clean site.', 'Aprobación Final', 'El pago se finaliza solo cuando estás completamente satisfecho con el trabajo y la limpieza.']
    ]
  };

  /* ================= I18N — the site ALWAYS starts in English ================= */
  var ES = {
    'top.msg': 'Agendando instalaciones de primavera en NY • NJ • CT.', 'top.cta': 'Pide tu presupuesto gratis →',
    'nav.home': 'Inicio', 'nav.google': 'Reseñas de Google', 'gr.kicker': 'Reseñas de Google', 'gr.title': 'Lo que Dicen Nuestros Clientes <span class="red-tx">en Google</span>', 'gr.loading': 'Cargando reseñas de Google…', 'gr.fbTitle': 'Lee nuestras reseñas en Google', 'gr.fbText': 'Mira lo que dicen propietarios de Nueva York, Nueva Jersey y Connecticut sobre A&amp;A Wood Flooring en nuestro Perfil de Empresa de Google.', 'gr.all': 'Ver todas las reseñas en Google', 'gr.write': 'Escribir una reseña', 'gr.attr': 'Reseñas de', 'h8.lead': 'A&amp;A Wood Flooring, Inc. ofrece servicios de pisos residenciales y comerciales con precisión y dedicación. Desde una simple reparación hasta una instalación completa, tenemos licencia y seguro para cualquier proyecto. Llama al (917) 930-4105 y pide tu presupuesto gratis.', 'h8.services': 'Nuestros Servicios', 'h8.s1': 'Años de experiencia', 'h8.s2': 'Pisos terminados', 'h8.s3': 'Con licencia y seguro', 'h8.s4': 'Lijado sin polvo', 'nav.transform': 'Antes y Después', 'nav.projects': 'Proyectos',
    'b.kicker': 'Con licencia y seguro · NY · NJ · CT', 'b.title': 'Pisos,<br><span class="red-tx">perfectos.</span>', 'b.lead': 'Instalación de madera, espiga a medida, lijado sin polvo HEPA y restauración — desde una simple reparación hasta una instalación completa, bien hecho desde la primera vez.', 'b.see': 'Ver proyectos ↓',
    'b.crew': 'Conoce a nuestro jefe de equipo', 'b.v1': 'Mira nuestro trabajo', 'b.v2': '10 videos reales en obra', 'b.rate': 'de clientes verificados en el Tri-State', 'b.quick': 'Presupuesto al instante', 'b.areas': 'Vamos a tu casa', 'b.areas2': 'Presupuesto gratis en sitio · Base en Meriden, CT',
    'ba.kicker': 'Antes y después', 'ba.title': 'Arrastra para Ver la <span class="red-tx">Transformación</span>', 'ba.p1': 'Borde decorativo', 'ba.p2': 'Escalera', 'ba.during': 'Durante la instalación', 'ba.after': 'Terminado',
    'hs.kicker': 'Proyectos seleccionados', 'hs.title': 'Recorre <span class="red-tx">Nuestros Pisos</span>', 'h6.kicker': '3D en vivo · Míranos instalar', 'h6.title': 'Instalamos Pisos<br>Que Vas a <span class="red-tx">Amar</span>.', 'h6.lead': 'Instalación de madera, espiga, lijado sin polvo y restauración en Nueva York, Nueva Jersey y Connecticut — con licencia, seguro y obsesionados con los detalles.', 'h6.hint': 'Arrastra la escena para mirar alrededor', 'nav.viz': 'Visualizador 3D',
    'hero.w1': 'Descubre', 'hero.w2': 'Pisos', 'hero.script': 'de Madera Premium', 'hero.explore': 'Ver nuestro trabajo', 'hero.bar': 'Madera · Espiga · Lijado sin polvo · Escaleras', 'hero.scroll': 'Baja',
    'viz.kicker': 'Visualizador 3D de pisos', 'viz.title': 'Diseña tu Piso <span class="red-tx">en 3D</span>', 'viz.lead': 'Elige patrón, color de tinte DuraSeal y acabado, y arrastra el cuarto para mirar alrededor. Cuando te guste, envíanoslo para un presupuesto gratis.',
    'viz.drag': '⟲ Arrastra para girar', 'viz.p': 'Patrón', 'viz.p1': 'Tabla recta', 'viz.p2': 'Espiga', 'viz.p3': 'Tejido de cesta', 'viz.t': 'Color de tinte · DuraSeal', 'viz.note': 'Los colores son aproximados. Probamos el tinte directamente en tu piso antes de aplicarlo.', 'viz.f': 'Acabado', 'viz.f1': 'Mate', 'viz.f2': 'Satinado', 'viz.f3': 'Brillante', 'viz.sel': 'Tu selección', 'viz.btn': 'Cotizar este piso', 'nav.contact': 'Contacto', 'nav.menu': 'Menú', 'nav.why': 'Por qué A&amp;A',
    'hero.title': 'Pisos de Madera <br>Premium', 'hero.rating': 'Calificación 5.0', 'hero.watch': 'Mira nuestro trabajo', 'hero.watch2': '10 videos · 15 fotos',
    'fd.loc': 'Ubicación', 'fd.svc': 'Servicio', 'nav.services': 'Servicios', 'nav.gallery': 'Galería', 'nav.estimator': 'Presupuesto', 'nav.reviews': 'Opiniones',
    'nav.about': 'Nosotros', 'nav.faq': 'Preguntas', 'nav.locations': 'Ubicaciones', 'nav.cta': 'Presupuesto Gratis',
    'hero.kicker': 'Con licencia y seguro · NY · NJ · CT', 'hero.t1': 'A&amp;A Wood Flooring Inc.', 'hero.t2': 'Expertos en',
    'hero.c1': 'pisos de madera terminados', 'hero.c2': 'reseñas certificadas', 'hero.c3': 'Con licencia y seguro completo',
    'hero.lead': 'Pisos residenciales y comerciales con precisión y dedicación — desde una simple reparación hasta una instalación completa. Madera, remodelación, lijado sin polvo HEPA, tintes personalizados y vinilo impermeable en <b>Nueva York, Nueva Jersey y Connecticut</b>.',
    'hero.cta1': 'Solicitar Presupuesto Gratis', 'hero.cta2': 'Llamar (917) 930-4105',
    'st.1': 'Años de experiencia', 'st.2': 'Pisos de madera terminados', 'st.3': 'Con licencia y seguro completo', 'st.4': 'Reseñas certificadas',
    'svc.kicker': 'Nuestra especialidad', 'svc.title': 'Servicios Completos <span class="red-tx">para Hogares y Negocios</span>',
    'svc.lead': 'Diseñados para máxima durabilidad y belleza en condominios, casas, brownstones y espacios comerciales.',
    'gal.kicker': 'Portafolio de proyectos reales', 'gal.title': 'Nuestro Trabajo. <span class="red-tx">Tu Inspiración.</span>',
    'gal.lead': 'Instalaciones reales, tintes personalizados y restauraciones sin polvo grabadas en obra en Nueva York, Nueva Jersey y Connecticut.',
    'gal.videos': 'Videos', 'gal.photos': 'Galería de Fotos',
    'gal.f.all': 'Todos', 'gal.f.finished': 'Terminados', 'gal.f.progress': 'En Proceso', 'gal.f.stairs': 'Escaleras',
    'gal.side1': 'Artesanía en movimiento', 'gal.side2': 'Mira instalaciones reales, tintes personalizados y restauraciones sin polvo en obra.', 'gal.side3': 'Quiero mi presupuesto',
    'why.kicker': 'Beneficios de A&amp;A', 'why.title': 'Excelencia <span class="red-tx">del Subsuelo al Acabado</span>',
    'why.lead': 'Mucho más que un piso bien instalado: tranquilidad total respaldada por especialistas certificados.',
    'why.t1': 'Beneficios', 'why.t2': 'Credenciales y Seguridad', 'why.t3': 'Nuestra Promesa',
    'how.kicker': 'Cómo trabajamos', 'how.title': 'De la Consulta al Piso Terminado <span class="red-tx">en 3 Pasos</span>',
    'how.1t': 'Inspección y Prueba de Humedad', 'how.1d': 'Visitamos tu propiedad con muestras de madera, tintes y medidores electrónicos de humedad. Tu presupuesto es 100% gratis.',
    'how.2t': 'Aclimatación y Nivelación Láser', 'how.2d': 'La madera se aclimata a tu hogar mientras nivelamos el subsuelo con láser y colocamos base acústica para un piso firme y silencioso.',
    'how.3t': 'Carpintería Artesanal y Acabado HEPA', 'how.3d': 'Nuestros maestros ejecutan cada unión con precisión, aspirando con equipos HEPA y sellando con recubrimientos Bona bajos en VOC.',
    'est.kicker': 'Calculadora de presupuesto', 'est.title': 'Calcula tu Inversión <span class="red-tx">en Segundos</span>',
    'est.lead': 'Proyección en tiempo real basada en materiales y mano de obra actuales del área Tri-State.',
    'est.svc': 'Selecciona el servicio', 'est.o1': 'Lijado y Restauración', 'est.o2': 'Instalación de Madera', 'est.o3': 'Vinilo de Lujo',
    'est.o4': 'Espiga y Diseños', 'est.o5': 'Reparación de Pisos', 'est.sqft': 'Pies cuadrados',
    'est.c1': 'Un cuarto (200 pie²)', 'est.c2': 'Casa promedio (1,200 pie²)', 'est.c3': 'Residencia grande (3,500 pie²)',
    'est.i1k': 'Propiedad', 'est.i1v': 'Residencial / Comercial / Co-op', 'est.i2k': 'Inspección', 'est.i2v': 'Presupuesto gratis con medición láser',
    'est.i3k': 'Incluye', 'est.i3v': 'Mano de obra, herramientas y contención HEPA',
    'est.out': 'Inversión total estimada', 'est.inc': 'Incluye preparación estándar, mano de obra de instalación/acabado y control de polvo HEPA.',
    'est.btn': 'Asegurar este Presupuesto', 'est.disc': '* Estimación preliminar basada en rangos estándar por pie², no es una cotización garantizada. El precio exacto se confirma en la inspección gratuita de humedad y subsuelo.',
    'rev.kicker': 'Testimonios verificados', 'rev.title': 'La Confianza de Familias <span class="red-tx">en Todo el Tri-State</span>',
    'rev.score': 'clientes verificados · NY · NJ · CT',
    'rev.1': '“A&amp;A transformó nuestros pisos de roble de 30 años en algo digno de una revista de arquitectura. El lijado sin polvo fue muy limpio y probaron 4 tintes directamente en el piso. Verdadera maestría.”',
    'rev.2': '“Otros contratistas se intimidaron con los cortes complejos, pero A&amp;A hizo nuestra espiga con precisión quirúrgica. Líneas perfectas y bordes impecables. ¡Muy recomendados!”',
    'rev.3': '“Instalaron vinilo de lujo en todo nuestro condominio de 2 habitaciones y la escalera. Puntuales cada mañana y terminaron antes de lo previsto. Ni un rasguño con nuestros dos golden retrievers.”',
    'rev.1s': 'Lijado y Tinte · Octubre 2025', 'rev.2s': 'Espiga · Noviembre 2025', 'rev.3s': 'Vinilo de Lujo · Enero 2026',
    'ab.kicker': 'Sobre A&amp;A Wood Flooring', 'ab.title': 'Más de una Década de <span class="red-tx">Maestría Artesanal</span>',
    'ab.lead': 'Fundada sobre principios de selección de madera sin concesiones, carpintería de precisión y ejecución limpia, A&amp;A Wood Flooring, Inc. sirve a propietarios exigentes en toda el área Tri-State.',
    'ab.quote': '“¡La satisfacción del cliente es nuestra meta! Garantizamos que nuestros servicios se cumplirán según tus especificaciones y expectativas, siempre.”',
    'ab.cta1': 'Solicitar Presupuesto', 'ab.cta2': 'Ver Zonas de Servicio',
    'loc.kicker': 'Cobertura regional', 'loc.title': 'Zonas de Servicio <span class="red-tx">en NY, NJ y CT</span>',
    'loc.lead': 'El traslado es gratis: llevamos muestras reales de madera y herramientas de diagnóstico hasta tu puerta.',
    'loc.ny': 'Nueva York', 'loc.nyd': 'Manhattan y brownstones, Brooklyn, Queens, Bronx, Staten Island, condado de Westchester y Long Island.',
    'loc.nj': 'Nueva Jersey', 'loc.njd': 'Hoboken, Jersey City, Newark, condado de Bergen, Hudson, Essex, Union, Passaic y Morris.',
    'loc.ct': 'Connecticut', 'loc.ctd': 'Con base en Meriden, CT. Condado de Fairfield (Greenwich, Stamford, Westport, Darien), New Haven y Hartford.',
    'faq.kicker': 'Preguntas frecuentes', 'faq.title': 'Todo lo que Necesitas Saber <span class="red-tx">de tu Proyecto</span>',
    'faq.1q': '¿Qué es el lijado sin polvo HEPA y cómo protege mi hogar?', 'faq.1a': 'El lijado sin polvo usa aspiradoras industriales de dos etapas con filtros HEPA certificados al 99.97% conectados directamente a la lijadora. Atrapa el polvo en el punto de contacto, mantiene el aire limpio, protege los muebles y evita que llegue a los conductos.',
    'faq.2q': '¿Cuánto tiempo debe aclimatarse la madera antes de instalarla?', 'faq.2a': 'La madera sólida suele necesitar de 5 a 7 días para aclimatarse a la temperatura y humedad de tu hogar. La de ingeniería, de 48 a 72 horas. Siempre medimos la humedad del subsuelo y de la madera con medidores calibrados antes de instalar.',
    'faq.3q': '¿Sus acabados son seguros para mascotas y bajos en VOC?', 'faq.3a': 'Sí. Usamos acabados comerciales al agua (como Bona Traffic HD) con certificación GREENGUARD Gold de bajas emisiones. Secan rápido, casi no tienen olor y resisten las uñas de las mascotas y el uso diario.',
    'faq.4q': '¿Emiten Certificados de Seguro (COI) para co-ops y condominios de NYC?', 'faq.4a': 'Sí. Tenemos seguro comercial de responsabilidad civil y compensación laboral, y emitimos COI específicos para cada edificio nombrando a la administración y a la junta como asegurados adicionales.',
    'faq.5q': '¿Cómo funciona el presupuesto gratis a domicilio?', 'faq.5a': 'Un estimador con experiencia visita tu casa con muestras reales de madera, tintes y herramientas de diagnóstico de humedad. Medimos con láser, evaluamos el subsuelo y te damos un presupuesto claro por escrito, sin cargos ocultos.',
    'ct.kicker': 'Presupuesto y consulta gratis', 'ct.title': 'Hagamos Realidad <span class="red-tx">tu Proyecto de Pisos</span>',
    'ct.lead': 'Habla directamente con nuestros estimadores. Llegamos con muestras de madera, tintes y herramientas de diagnóstico del subsuelo.',
    'ct.k1': 'Teléfono directo', 'ct.k2': 'Correo electrónico', 'ct.v2': 'Envía planos, dibujos o fotos', 'ct.k3': 'Zonas de servicio', 'ct.v3': 'Con base en Meriden, CT',
    'ct.k4': 'Horario de atención', 'ct.v4': 'Lun–Sáb: 7:00 AM – 6:00 PM', 'ct.v4b': 'Citas de emergencia disponibles',
    'ct.fh': 'Solicita tu Presupuesto Gratis a Domicilio', 'ct.fs': 'Completa el formulario o escríbenos por WhatsApp para una respuesta inmediata.',
    'ct.p1': 'Casa residencial / Unifamiliar', 'ct.p2': 'Apartamento / Condominio / Co-op', 'ct.p3': 'Espacio comercial / Tienda', 'ct.p4': 'Brownstone histórico / Renovación',
    'ct.s1': 'Lijado y Restauración (Sin polvo HEPA)', 'ct.s2': 'Instalación de Pisos de Madera', 'ct.s3': 'Vinilo de Lujo (100% Impermeable)', 'ct.s4': 'Espiga y Diseños a Medida', 'ct.s5': 'Reparación de Pisos y Entretejido', 'ct.s6': 'Escaleras, Molduras y Zócalos',
    'ct.name': 'Nombre completo *', 'ct.tel': 'Teléfono *', 'ct.email': 'Correo electrónico (opcional)', 'ct.loc': 'Ubicación del proyecto * (Ciudad / ZIP)', 'ct.area': 'Área aproximada (pie²)', 'ct.notes': 'Cuéntanos sobre tu proyecto (tipo de madera, fechas, cuartos)…',
    'ct.send': 'Solicitar Presupuesto Gratis', 'ct.wa': 'Enviar por WhatsApp',
    'ct.priv': 'Respetamos tu privacidad. Tu información solo se usa para darte tu presupuesto y nunca se comparte con terceros.',
    'ft.tag': 'Calidad • Diseño • Durabilidad · Con Licencia y Seguro Completo', 'ft.areas': 'Zonas de servicio: Nueva York, Nueva Jersey y Connecticut (base en Meriden, CT)', 'ft.svc': 'Servicios:', 'ft.loc': 'Zonas:', 'ft.by': 'Realizado por', 'ft.byc': 'Contacto'
  };
  var ROT = {
    en: ['Hardwood Floors', 'Herringbone Patterns', 'Dustless Sanding', 'Custom Staining', 'Staircases & Trim', 'Luxury Vinyl'],
    es: ['Pisos de Madera', 'Diseños en Espiga', 'Lijado sin Polvo', 'Tintes a Medida', 'Escaleras y Molduras', 'Vinilo de Lujo']
  };
  var MSG = {
    en: { req: 'Please fill out all required fields: Name, Phone Number and Project Location.', sending: 'Sending…', ok: 'Thank you! Your request was sent. An estimator will contact you shortly.', fail: 'We couldn’t reach our form service, so we opened your email app with your request already written — just press Send. You can also call (917) 930-4105 or use WhatsApp.', local: 'You opened the page as a local file, so we opened your email app with your request already written — just press Send. (The form sends automatically once the site is online.)', play: 'Play video: ' },
    es: { req: 'Completa los campos obligatorios: Nombre, Teléfono y Ubicación del proyecto.', sending: 'Enviando…', ok: '¡Gracias! Tu solicitud fue enviada. Un estimador te contactará pronto.', fail: 'No pudimos conectar con el servicio del formulario, así que abrimos tu correo con la solicitud ya escrita — solo presiona Enviar. También puedes llamar al (917) 930-4105 o usar WhatsApp.', local: 'Abriste la página como archivo local, así que abrimos tu correo con la solicitud ya escrita — solo presiona Enviar. (El formulario envía automáticamente cuando el sitio está en internet.)', play: 'Ver video: ' }
  };

  var lang = 'en';
  // English texts: read from the page, or (on /es/, whose HTML is already Spanish) from assets/i18n-en.js
  var EN = {};
  var tNodes = document.querySelectorAll('[data-i18n]');
  var pNodes = document.querySelectorAll('[data-i18n-ph]');
  if (window.I18N_EN) { for (var k in window.I18N_EN) EN[k] = window.I18N_EN[k]; }
  else {
    tNodes.forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
    pNodes.forEach(function (el) { EN[el.dataset.i18nPh] = el.placeholder; });
  }

  function setLang(next) {
    lang = next;
    var d = next === 'es' ? ES : EN;
    tNodes.forEach(function (el) { if (d[el.dataset.i18n]) el.innerHTML = d[el.dataset.i18n]; });
    pNodes.forEach(function (el) { if (d[el.dataset.i18nPh]) el.placeholder = d[el.dataset.i18nPh]; });
    document.documentElement.lang = next;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === next)); });
    if (typeof vizLabel === 'function' && document.getElementById('tone-name')) vizLabel();
    if (typeof grRender === 'function' && grSec) { var _rl = grState; if (_rl === 'ready' || _rl === 'fallback') grRender(); else document.getElementById('gr-count').textContent = GR_TXT[next].loading; }
    if (typeof sayLine === 'function' && hsTrack) { sayLine(); hsLabels(); hsScroll(); }
    renderServiceList(); showService(svcIdx, true);
    renderWhy();
    labelMedia();
  }

  /* ================= PROGRESS BAR + NAV ================= */
  var bar = document.getElementById('progress');
  window.addEventListener('scroll', function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  }, { passive: true });

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var hdr = document.getElementById('top');
  function menu(open) {
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open); hdr.classList.add('scrolled');
    if (!open) onScrollHdr();
  }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) menu(false); });
  function onScrollHdr() { hdr.classList.toggle('scrolled', scrollY > 60 || nav.classList.contains('open')); }
  window.addEventListener('scroll', onScrollHdr, { passive: true }); onScrollHdr();

  var navLinks = document.querySelectorAll('.nav4 a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === 'hero' ? 'top' : e.target.id;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['hero', 'services', 'transform', 'projects', 'gallery', 'benefits', 'estimator', 'testimonials', 'about', 'faq', 'contact'].forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ================= DESIGN 7: bento hero, before/after, horizontal projects, cursor ================= */
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  // bento: instant estimate
  var qSvc = document.getElementById('q-svc'), qRng = document.getElementById('q-rng');
  if (qSvc) {
  function qCalc() {
    var r = qSvc.querySelector('.on').dataset.r.split(',').map(Number), a = +qRng.value;
    document.getElementById('q-sf').textContent = a.toLocaleString('en-US');
    document.getElementById('q-out').textContent = '$' + (r[0] * a).toLocaleString('en-US') + ' – $' + (r[1] * a).toLocaleString('en-US');
  }
  qSvc.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; qSvc.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); qCalc(); });
  qRng.addEventListener('input', qCalc); qCalc();
  }

  // bento: mascot tile — follows the pointer, talks when clicked
  var tM = document.getElementById('t-mascot'), bM = document.getElementById('b-mascot'), bub = document.getElementById('m-bubble');
  var LINES = {
    en: ['Woof! Need new floors? 🪵', 'I measure twice, cut once.', 'Dustless sanding = happy paws 🐾', 'Herringbone is my favorite!', '1,500+ floors and counting!', 'Tap “Free Estimate” — it’s free!'],
    es: ['¡Guau! ¿Necesitas pisos nuevos? 🪵', 'Mido dos veces, corto una.', 'Lijado sin polvo = patitas felices 🐾', '¡La espiga es mi favorita!', '¡Más de 1,500 pisos y contando!', 'Toca “Presupuesto gratis” — ¡es gratis!']
  };
  var line = 0;
  function sayLine() { if (!bub) return; bub.textContent = LINES[lang][line % LINES[lang].length]; }
  if (tM) tM.addEventListener('click', function () { line++; sayLine(); bub.classList.remove('bump'); void bub.offsetWidth; bub.classList.add('bump'); });
  if (tM && fine && !reduce) {
    tM.addEventListener('mousemove', function (e) {
      var r = tM.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      bM.style.transform = 'translate(' + x * 26 + 'px,' + y * 14 + 'px) rotate(' + x * 6 + 'deg)';
    });
    tM.addEventListener('mouseleave', function () { bM.style.transform = ''; });
  }

  // before / after slider
  var ba = document.getElementById('ba'), baH = document.getElementById('ba-handle');
  var PAIRS = [['Unknown-.jpg', 'Unknown--.jpg'], ['Unknown-4.jpg', 'Unknown-5.jpg']];
  function setPos(p) { p = Math.max(2, Math.min(98, p)); ba.style.setProperty('--pos', p + '%'); baH.setAttribute('aria-valuenow', Math.round(p)); }
  var baDrag = false;
  function baMove(e) { var r = ba.getBoundingClientRect(); setPos((e.clientX - r.left) / r.width * 100); }
  ba.addEventListener('pointerdown', function (e) { baDrag = true; ba.setPointerCapture(e.pointerId); baMove(e); });
  ba.addEventListener('pointermove', function (e) { if (baDrag) baMove(e); });
  ['pointerup', 'pointercancel'].forEach(function (ev) { ba.addEventListener(ev, function () { baDrag = false; }); });
  baH.addEventListener('keydown', function (e) {
    var curEl = parseFloat(getComputedStyle(ba).getPropertyValue('--pos')) || 50;
    if (e.key === 'ArrowLeft') setPos(curEl - 5); if (e.key === 'ArrowRight') setPos(curEl + 5);
  });
  document.querySelectorAll('#ba-seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#ba-seg button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      var p = PAIRS[+b.dataset.pair];
      ba.classList.add('fade');
      setTimeout(function () {
        document.getElementById('ba-before-img').src = ASSETS + 'imagenes/' + p[0];
        document.getElementById('ba-after').src = ASSETS + 'imagenes/' + p[1];
        ba.classList.remove('fade'); setPos(50);
      }, 250);
    });
  });
  // intro sweep so visitors notice it can be dragged
  if ('IntersectionObserver' in window && !reduce) {
    var baIO = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; baIO.disconnect();
      var t0 = performance.now();
      (function sweep(t) { var k = (t - t0) / 1600; if (k > 1 || baDrag) return; setPos(50 + Math.sin(k * Math.PI * 2) * 28); requestAnimationFrame(sweep); })(t0);
    }, { threshold: .5 });
    baIO.observe(ba);
  }

  // horizontal pinned projects
  var HS = [1, 0, 3, 4, 5, 8, 9, 10, 12, 7];
  var hsTrack = document.getElementById('hs-track');
  HS.forEach(function (pi, k) {
    var p = PHOTOS[pi], b = document.createElement('button');
    b.type = 'button'; b.className = 'hs-card' + (p.size === 'wide' ? ' wide' : ''); b.dataset.i = pi;
    b.innerHTML = '<img loading="lazy" src="' + ASSETS + 'imagenes/' + p.f + '" alt=""><span class="hs-n">' + (k < 9 ? '0' : '') + (k + 1) + '</span><span class="hs-c"></span>';
    b.addEventListener('click', function () { var v = visible().indexOf(pi); openLb(v < 0 ? 0 : v); });
    hsTrack.appendChild(b);
  });
  var endCard = document.createElement('div');
  endCard.className = 'hs-end';
  endCard.innerHTML = '<h3 data-x="1"></h3><p></p><a class="pill-btn white" href="#contact"></a>';
  hsTrack.appendChild(endCard);
  document.getElementById('hs-n').textContent = HS.length;
  function hsLabels() {
    hsTrack.querySelectorAll('.hs-card').forEach(function (b) { var p = PHOTOS[+b.dataset.i]; b.querySelector('.hs-c').textContent = p[lang]; b.querySelector('img').alt = p[lang]; });
    endCard.querySelector('h3').textContent = lang === 'es' ? '¿El próximo piso? El tuyo.' : 'Next floor? Yours.';
    endCard.querySelector('p').textContent = lang === 'es' ? 'Visita, medidas y presupuesto por escrito gratis.' : 'Free visit, measurements and written quote.';
    endCard.querySelector('a').textContent = lang === 'es' ? 'Pedir presupuesto' : 'Get my estimate';
  }
  var hsSec = document.getElementById('projects'), hsBar = document.getElementById('hs-bar'), hsI = document.getElementById('hs-i');
  function hsScroll() {
    if (window.matchMedia('(max-width:720px)').matches) { hsTrack.style.transform = ''; return; }
    var r = hsSec.getBoundingClientRect(), total = hsSec.offsetHeight - innerHeight;
    var p = Math.min(1, Math.max(0, -r.top / total));
    var max = hsTrack.scrollWidth - innerWidth + 40;
    hsTrack.style.transform = 'translate3d(' + (-max * p) + 'px,0,0)';
    hsBar.style.width = (p * 100) + '%';
    var n = Math.min(HS.length, Math.floor(p * HS.length) + 1); hsI.textContent = (n < 10 ? '0' : '') + n;
  }
  window.addEventListener('scroll', hsScroll, { passive: true }); window.addEventListener('resize', hsScroll);

  // custom cursor + magnetic buttons
  if (fine && !reduce) {
    var curEl = document.getElementById('cursor'), curT = document.getElementById('cursor-t');
    var mx = -100, my = -100, cx = -100, cy = -100;
    document.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      var t = e.target, label = '';
      if (t.closest('.ba')) label = lang === 'es' ? 'Arrastra' : 'Drag';
      else if (t.closest('.t-video, .reel, .player-cover')) label = 'Play';
      else if (t.closest('.ph, .hs-card')) label = lang === 'es' ? 'Ver' : 'View';
      else if (t.closest('.t-mascot')) label = lang === 'es' ? '¡Hola!' : 'Hi!';
      else if (t.closest('#room-wrap')) label = lang === 'es' ? 'Girar' : 'Rotate';
      curEl.classList.toggle('big', !!label);
      curEl.classList.toggle('link', !label && !!t.closest('a, button, select, input, summary'));
      curT.textContent = label;
    });
    (function loop() { cx += (mx - cx) * .22; cy += (my - cy) * .22; curEl.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
    document.querySelectorAll('.mag, .pill-btn.red').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .3 + 'px)'; });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }


  /* ================= DESIGN 8 hero: floating dust + mascot parallax ================= */
  var dustBox = document.getElementById('h8-dust');
  if (dustBox && !reduce) for (var di = 0; di < 34; di++) {
    var dd = document.createElement('i');
    dd.style.left = (Math.random() * 100) + '%';
    dd.style.setProperty('--dx', ((Math.random() - .5) * 160) + 'px');
    dd.style.animationDuration = (9 + Math.random() * 12) + 's';
    dd.style.animationDelay = (-Math.random() * 20) + 's';
    var sz = 1.5 + Math.random() * 3; dd.style.width = dd.style.height = sz + 'px';
    dustBox.appendChild(dd);
  }
  var h8 = document.getElementById('hero'), h8m = document.querySelector('#h8-mascot img');
  if (h8m && fine && !reduce) {
    h8.addEventListener('mousemove', function (e) {
      var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      h8m.style.translate = (x * -30) + 'px ' + (y * -20) + 'px';
      document.querySelector('.h8-bg').style.translate = (x * 18) + 'px ' + (y * 12) + 'px';
    });
  }

  /* ================= 3D FLOOR VISUALIZER ================= */
  // DuraSeal® stain colors (code, name, approximate RGB sampled from the DuraSeal color chart)
  var DURASEAL = [
    ['112', 'Golden Oak', [178, 127, 67]],
    ['111', 'Provincial', [131, 88, 40]],
    ['124', 'Special Walnut', [149, 97, 44]],
    ['145', 'Golden Pecan', [184, 124, 47]],
    ['140', 'Colonial Maple', [185, 118, 65]],
    ['141', 'Fruitwood', [183, 133, 78]],
    ['125', 'Red Mahogany', [81, 29, 11]],
    ['133', 'English Chestnut', [124, 78, 31]],
    ['135', 'Cherry', [182, 107, 48]],
    ['170', 'Weathered Oak', [174, 141, 104]],
    ['171', 'Dark Walnut', [88, 44, 12]],
    ['175', 'Jacobean', [79, 46, 20]],
    ['143/243', 'Sedona Red', [143, 87, 50]],
    ['123/223', 'Coffee Brown', [86, 57, 47]],
    ['139/239', 'Rosewood', [130, 84, 41]],
    ['102/202', 'Nutmeg', [179, 129, 68]],
    ['121/221', 'Golden Brown', [149, 97, 42]],
    ['116/216', 'Antique Brown', [125, 92, 46]],
    ['108/208', 'Royal Mahogany', [110, 73, 53]],
    ['104/204', 'Chestnut', [136, 93, 52]],
    ['172', 'Classic Gray', [136, 124, 106]],
    ['110/210', 'Neutral', [225, 177, 108]],
    ['137/237', 'Spice Brown', [112, 79, 42]],
    ['199', 'True Black', [50, 40, 39]],
    ['131/231', 'Ebony', [27, 24, 15]],
    ['128/228', 'Medium Brown', [134, 98, 50]],
    ['150', 'Gunstock', [170, 98, 56]],
    ['122', 'Mesquite Red', [143, 80, 59]],
    ['130', 'Early American', [157, 107, 48]],
    ['101', 'Country White', [230, 223, 213]],
    ['173', 'Espresso', [118, 81, 39]]
  ];
  var TONES = {};
  DURASEAL.forEach(function (s) { TONES[s[0]] = { c: s[2], en: s[0] + ' · ' + s[1], es: s[0] + ' · ' + s[1] }; });
  (function buildStains() {
    var box = document.getElementById('v-tone'); if (!box) return;
    DURASEAL.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button'; b.dataset.v = s[0]; b.title = s[0] + ' ' + s[1];
      b.setAttribute('aria-label', 'DuraSeal ' + s[0] + ' ' + s[1]);
      b.style.setProperty('--c', 'rgb(' + s[2].join(',') + ')');
      if (s[0] === '112') b.className = 'on';
      box.appendChild(b);
    });
    var name = document.getElementById('tone-name');
    box.addEventListener('mouseover', function (e) { var b = e.target.closest('button'); if (b) name.textContent = TONES[b.dataset.v][lang]; });
    box.addEventListener('mouseleave', function () { name.textContent = TONES[viz.tone][lang]; });
  })();
  var PAT = { straight: ['Straight plank', 'Tabla recta'], herringbone: ['Herringbone', 'Espiga'], basket: ['Basketweave', 'Tejido de cesta'] };
  var FIN = { matte: ['Matte', 'Mate', .08], satin: ['Satin', 'Satinado', .35], gloss: ['Gloss', 'Brillante', .75] };
  var viz = { pattern: 'straight', tone: '112', finish: 'satin' };

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function plank(ctx, x, y, w, h, base) {
    var v = rnd(-22, 22), r = base[0] + v, g = base[1] + v * .8, b = base[2] + v * .6;
    ctx.fillStyle = 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
    ctx.fillRect(x, y, w, h);
    var horiz = w >= h, len = horiz ? w : h, wid = horiz ? h : w;
    for (var i = 0; i < 7; i++) {                       // grain lines along the plank
      ctx.strokeStyle = 'rgba(' + (Math.random() < .5 ? '0,0,0' : '255,255,255') + ',' + rnd(.04, .12) + ')';
      ctx.lineWidth = rnd(.6, 1.6);
      ctx.beginPath();
      var o = rnd(2, wid - 2), amp = rnd(.5, 2.5), ph = rnd(0, 6);
      for (var s = 0; s <= len; s += 8) {
        var off = o + Math.sin(s / rnd(30, 60) + ph) * amp;
        if (horiz) { s ? ctx.lineTo(x + s, y + off) : ctx.moveTo(x + s, y + off); }
        else { s ? ctx.lineTo(x + off, y + s) : ctx.moveTo(x + off, y + s); }
      }
      ctx.stroke();
    }
    if (Math.random() < .35) {                          // knot
      ctx.fillStyle = 'rgba(40,20,10,.18)';
      ctx.beginPath();
      ctx.ellipse(x + (horiz ? rnd(10, w - 10) : w / 2), y + (horiz ? h / 2 : rnd(10, h - 10)), horiz ? 6 : 2.5, horiz ? 2.5 : 6, 0, 0, 7);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(20,10,5,.55)'; ctx.lineWidth = 1.2;  // seams
    ctx.strokeRect(x + .5, y + .5, w - 1, h - 1);
  }
  function texture() {
    var S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S;
    var ctx = cv.getContext('2d'), base = TONES[viz.tone].c, W = 30;
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(0, 0, S, S);
    if (viz.pattern === 'straight') {
      for (var y = 0; y < S; y += W) {
        var x = -rnd(0, 260);
        while (x < S) { var L = rnd(180, 380); plank(ctx, x, y, L, W, base); x += L; }
      }
    } else if (viz.pattern === 'basket') {
      var B = W * 3;
      for (var by = 0; by < S; by += B) for (var bx = 0; bx < S; bx += B) {
        var hz = ((bx + by) / B) % 2 === 0;
        for (var k = 0; k < 3; k++) hz ? plank(ctx, bx, by + k * W, B, W, base) : plank(ctx, bx + k * W, by, W, B, base);
      }
    } else { // herringbone: stair-step of L×W bricks, rotated 45°
      var Wd = 26, Ln = Wd * 4;
      ctx.save(); ctx.translate(S / 2, S / 2); ctx.rotate(Math.PI / 4);
      for (var n = -14; n <= 14; n++) {                 // strips shifted by (L,-L)
        for (var m = -40; m <= 40; m++) {
          var ox = m * Wd + n * Ln, oy = m * Wd - n * Ln;
          if (Math.abs(ox) > S + Ln || Math.abs(oy) > S + Ln) continue;
          plank(ctx, ox, oy, Ln, Wd, base);
          plank(ctx, ox, oy + Wd, Wd, Ln, base);
        }
      }
      ctx.restore();
    }
    return cv.toDataURL('image/jpeg', .86);
  }
  var floor = document.getElementById('floor');
  function vizLabel() {
    var i = lang === 'es' ? 1 : 0;
    document.getElementById('tone-name').textContent = TONES[viz.tone][lang];
    document.getElementById('viz-sum').textContent = PAT[viz.pattern][i] + ' · ' + TONES[viz.tone][lang] + ' · ' + FIN[viz.finish][i];
  }
  function vizRender() {
    floor.style.backgroundImage = 'url(' + texture() + ')';
    floor.style.setProperty('--gloss', FIN[viz.finish][2]);
    vizLabel();
  }
  [['v-pattern', 'pattern'], ['v-tone', 'tone'], ['v-finish', 'finish']].forEach(function (g) {
    var box = document.getElementById(g[0]);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      viz[g[1]] = b.dataset.v;
      if (g[1] === 'finish') { floor.style.setProperty('--gloss', FIN[viz.finish][2]); vizLabel(); } else vizRender();
    });
  });
  document.getElementById('viz-quote').addEventListener('click', function () {
    var map = { straight: 1, herringbone: 3, basket: 3 };
    document.getElementById('cs').selectedIndex = map[viz.pattern];
    document.getElementById('nt').value = (lang === 'es' ? 'Diseño del visualizador 3D: ' : '3D visualizer selection: ') + document.getElementById('viz-sum').textContent;
  });

  // drag to rotate the room
  var room = document.getElementById('room'), rw = document.getElementById('room-wrap'), dog = document.getElementById('dog');
  var ry = -18, rx = -16, drag = null, auto = true;
  var zBase = window.matchMedia('(max-width:720px)').matches ? -330 : -150;
  function roomT() {
    room.style.transform = 'translateZ(' + zBase + 'px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
    dog.style.transform = 'translate3d(150px,75px,40px) rotateY(' + (-ry) + 'deg)';
  }
  rw.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, ry: ry, rx: rx }; auto = false; rw.classList.add('used'); rw.setPointerCapture(e.pointerId); });
  rw.addEventListener('pointermove', function (e) {
    if (!drag) return;
    ry = Math.max(-42, Math.min(42, drag.ry + (e.clientX - drag.x) * .25));
    rx = Math.max(-34, Math.min(-6, drag.rx - (e.clientY - drag.y) * .15));
    roomT();
  });
  ['pointerup', 'pointercancel'].forEach(function (ev) { rw.addEventListener(ev, function () { drag = null; }); });
  var a0 = performance.now();
  (function swayRoom(t) { if (auto && !reduce) { ry = Math.sin((t - a0) / 2600) * 24; roomT(); requestAnimationFrame(swayRoom); } })(a0);
  roomT(); vizRender();

  /* ================= 3D TILT on cards ================= */
  if (fine && !reduce) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.ph, .reel, .why, .loc, .stat, .svc-panel, .t-card, .g-tile');
      if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add('tilt');
      c.style.transform = 'perspective(900px) rotateX(' + (-y * 8) + 'deg) rotateY(' + (x * 10) + 'deg) translateZ(6px)';
      if (!c._tl) { c._tl = true; c.addEventListener('pointerleave', function () { c.style.transform = ''; }); }
    });
  }

  /* ================= COUNTERS ================= */
  function countUp(el) {
    var to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = null, dur = 1600;
    function f(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 3));
      el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  var counters = document.querySelectorAll('.count');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
    }, { threshold: .6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else counters.forEach(countUp);

  /* ================= SERVICES (tabs) ================= */
  var svcList = document.getElementById('svc-list');
  var svcIdx = 0, svcTimer = null;
  function renderServiceList() {
    svcList.innerHTML = '';
    SERVICES.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'svc-item'; b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === svcIdx));
      b.innerHTML = '<span class="n">0' + (i + 1) + '</span><span>' + s[lang][0].replace(/&/g, '&amp;') + '</span><span class="ar">→</span>';
      b.addEventListener('click', function () { stopAuto(); showService(i); });
      b.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) { stopAuto(); showService(i); } });
      svcList.appendChild(b);
    });
  }
  var svcImg = document.getElementById('svc-img');
  function showService(i, instant) {
    if (i === svcIdx && !instant && svcList.children[i].getAttribute('aria-selected') === 'true' && svcImg.dataset.i == i) return;
    svcIdx = i;
    var s = SERVICES[i];
    svcList.querySelectorAll('.svc-item').forEach(function (b, j) { b.setAttribute('aria-selected', String(j === i)); });
    var src = ASSETS + 'imagenes/' + s.img;
    if (svcImg.dataset.i != i) {
      svcImg.classList.add('fade');
      setTimeout(function () { svcImg.src = src; svcImg.alt = s[lang][0]; svcImg.dataset.i = i; svcImg.onload = function () { svcImg.classList.remove('fade'); }; }, instant ? 0 : 220);
    }
    document.getElementById('svc-tag').textContent = s.tag[lang];
    document.getElementById('svc-name').textContent = s[lang][0];
    document.getElementById('svc-desc').textContent = s[lang][1];
    document.getElementById('svc-cta').textContent = s[lang][2];
    var body = document.querySelector('.svc-body');
    body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap');
  }
  document.getElementById('svc-cta').addEventListener('click', function () {
    var map = [1, 3, 0, 2, 4, 0, 0, 5];
    document.getElementById('cs').selectedIndex = map[svcIdx];
  });
  function stopAuto() { clearInterval(svcTimer); svcTimer = null; }
  renderServiceList(); showService(0, true);
  svcTimer = setInterval(function () { showService((svcIdx + 1) % SERVICES.length); }, 5000);

  /* ================= WHY A&A ================= */
  var whySet = 'benefits';
  var whyGrid = document.getElementById('why-grid');
  function renderWhy() {
    whyGrid.innerHTML = '';
    WHY[whySet].forEach(function (w, i) {
      var d = document.createElement('article');
      d.className = 'why'; d.style.animationDelay = (i * 70) + 'ms';
      var t = lang === 'es' ? [w[3], w[4]] : [w[1], w[2]];
      d.innerHTML = '<div class="ic"><svg viewBox="0 0 24 24">' + IC[w[0]] + '</svg></div><h3></h3><p></p>';
      d.querySelector('h3').textContent = t[0]; d.querySelector('p').textContent = t[1];
      whyGrid.appendChild(d);
    });
  }
  whyGrid.addEventListener('mousemove', function (e) {
    var c = e.target.closest('.why'); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px');
  });
  document.querySelectorAll('#why-seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#why-seg button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      whySet = b.dataset.set; renderWhy();
    });
  });
  renderWhy();

  /* ================= HOW IT WORKS (scroll-filled line) ================= */
  var stepsEl = document.getElementById('steps'), fill = document.getElementById('steps-fill');
  var stepEls = stepsEl.querySelectorAll('.step');
  function stepsProgress() {
    var r = stepsEl.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / (r.height + innerHeight * .2)));
    fill.style.width = (p * 100) + '%';
    stepEls.forEach(function (s, i) { s.classList.toggle('lit', p >= i / (stepEls.length - 1) - .02 || (i === 0 && p > 0)); });
  }
  window.addEventListener('scroll', stepsProgress, { passive: true }); stepsProgress();

  /* ================= ESTIMATOR ================= */
  var opts = document.getElementById('est-opts');
  var rng = document.getElementById('rng'), num = document.getElementById('sf-num'), out = document.getElementById('out');
  var shown = [3400, 5950], anim = null;
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function calc() {
    var r = opts.querySelector('.on').dataset.r.split(',').map(Number);
    var a = Math.max(50, +num.value || 0);
    var target = [r[0] * a, r[1] * a], from = shown.slice(), t0 = null;
    cancelAnimationFrame(anim);
    (function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - p, 3);
      shown = [from[0] + (target[0] - from[0]) * e, from[1] + (target[1] - from[1]) * e];
      out.textContent = money(shown[0]) + ' – ' + money(shown[1]);
      if (p < 1) anim = requestAnimationFrame(step);
    })(performance.now());
  }
  opts.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    opts.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); calc();
  });
  rng.addEventListener('input', function () { num.value = rng.value; calc(); });
  num.addEventListener('input', function () { if (+num.value >= 100 && +num.value <= 4000) rng.value = num.value; calc(); });
  document.querySelectorAll('.est .chips button').forEach(function (b) {
    b.addEventListener('click', function () { rng.value = num.value = b.dataset.v; calc(); });
  });
  document.getElementById('lock').addEventListener('click', function () {
    var o = opts.querySelector('.on');
    document.getElementById('ar').value = num.value;
    var idx = [].indexOf.call(opts.children, o);
    document.getElementById('cs').selectedIndex = [0, 1, 2, 3, 4][idx];
    document.getElementById('nt').value = (lang === 'es' ? 'Presupuesto estimado: ' : 'Online estimate: ') + o.querySelector('b').textContent + ' · ' + num.value + ' sq ft · ' + out.textContent;
  });

  /* ================= TESTIMONIALS CAROUSEL ================= */
  var track = document.getElementById('t-track'), dots = document.getElementById('t-dots');
  var tN = track.children.length, tI = 0, tTimer;
  for (var k = 0; k < tN; k++) {
    (function (k) {
      var d = document.createElement('button'); d.setAttribute('aria-label', 'Review ' + (k + 1));
      d.addEventListener('click', function () { go(k); restart(); }); dots.appendChild(d);
    })(k);
  }
  function go(i) {
    tI = (i + tN) % tN; track.style.transform = 'translateX(' + (-100 * tI) + '%)';
    [].forEach.call(dots.children, function (d, j) { d.classList.toggle('on', j === tI); });
  }
  function restart() { clearInterval(tTimer); tTimer = setInterval(function () { go(tI + 1); }, 6000); }
  document.getElementById('t-prev').addEventListener('click', function () { go(tI - 1); restart(); });
  document.getElementById('t-next').addEventListener('click', function () { go(tI + 1); restart(); });
  var tx0 = null;
  track.addEventListener('touchstart', function (e) { tx0 = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) { if (tx0 === null) return; var dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) { go(tI + (dx < 0 ? 1 : -1)); restart(); } tx0 = null; });
  go(0); restart();

  /* ================= GALLERY SWITCH ================= */
  var galSeg = document.getElementById('gal-seg');
  galSeg.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      galSeg.querySelectorAll('button').forEach(function (x) {
        var on = x === b;
        x.setAttribute('aria-selected', String(on));
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      if (b.dataset.pane !== 'videos') { player.pause(); wall.querySelectorAll('img').forEach(function (im) { im.loading = 'eager'; }); }
    });
  });

  /* ================= VIDEO STUDIO ================= */
  var player = document.getElementById('player');
  var cover = document.getElementById('player-cover');
  var reels = document.getElementById('reels');
  var pTitle = document.getElementById('p-title');
  var pCount = document.getElementById('p-count');
  var cur = 0;

  VIDEOS.forEach(function (v, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'reel'; b.dataset.i = i;
    b.innerHTML = '<img loading="lazy" src="' + ASSETS + 'videos/posters/' + v.f.replace('.mp4', '.jpg') + '" alt="">' +
      '<span class="r-dur">▶ ' + v.d + '</span><span class="r-now">NOW</span><span class="r-t"></span>';
    b.addEventListener('click', function () {
      load(i, true);
      if (window.matchMedia('(max-width:720px)').matches) document.querySelector('.player').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    reels.appendChild(b);
  });

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function load(i, autoplay) {
    cur = (i + VIDEOS.length) % VIDEOS.length;
    var v = VIDEOS[cur];
    player.src = ASSETS + 'videos/' + v.f;
    player.poster = ASSETS + 'videos/posters/' + v.f.replace('.mp4', '.jpg');
    pTitle.textContent = v[lang];
    pCount.textContent = pad(cur + 1) + ' / ' + pad(VIDEOS.length);
    reels.querySelectorAll('.reel').forEach(function (r) { r.classList.toggle('on', +r.dataset.i === cur); });
    if (autoplay) { cover.hidden = true; player.play().catch(function () { cover.hidden = false; }); }
    else cover.hidden = false;
  }
  cover.addEventListener('click', function () { cover.hidden = true; player.play(); });
  player.addEventListener('play', function () { cover.hidden = true; });
  player.addEventListener('ended', function () { load(cur + 1, true); });
  document.getElementById('p-prev').addEventListener('click', function () { load(cur - 1, true); });
  document.getElementById('p-next').addEventListener('click', function () { load(cur + 1, true); });
  load(0, false);

  /* ================= PHOTO WALL ================= */
  var wall = document.getElementById('wall');
  var filters = document.getElementById('filters');
  var filter = 'all';
  PHOTOS.forEach(function (p, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ph' + (p.size === 'wide' ? ' wide' : ''); b.dataset.i = i;
    b.innerHTML = '<img loading="lazy" decoding="async" src="' + ASSETS + 'imagenes/' + p.f + '" alt=""><span class="zoom" aria-hidden="true">⤢</span><figcaption></figcaption>';
    b.addEventListener('click', function () { openLb(visible().indexOf(i)); });
    wall.appendChild(b);
  });
  function visible() {
    return PHOTOS.map(function (p, i) { return i; }).filter(function (i) { return filter === 'all' || PHOTOS[i].cats.indexOf(filter) > -1; });
  }
  filters.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.filter;
    filters.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    var vis = visible();
    wall.querySelectorAll('.ph').forEach(function (el) { el.classList.toggle('is-hidden', vis.indexOf(+el.dataset.i) === -1); });
  });

  function labelMedia() {
    wall.querySelectorAll('.ph').forEach(function (b) {
      var p = PHOTOS[+b.dataset.i];
      b.querySelector('figcaption').textContent = p[lang];
      b.querySelector('img').alt = p[lang];
      b.setAttribute('aria-label', p[lang]);
    });
    reels.querySelectorAll('.reel').forEach(function (b) {
      var v = VIDEOS[+b.dataset.i];
      b.querySelector('.r-t').textContent = v[lang];
      b.setAttribute('aria-label', MSG[lang].play + v[lang]);
    });
    pTitle.textContent = VIDEOS[cur][lang];
  }

  /* lightbox */
  var lb = document.getElementById('lb'), stage = document.getElementById('lb-stage'), cap = document.getElementById('lb-cap');
  var pos = 0, lastFocus = null, tx = null;
  function renderLb() {
    var list = visible(), p = PHOTOS[list[pos]];
    stage.innerHTML = '<img src="' + ASSETS + 'imagenes/' + p.f + '" alt="">';
    stage.firstChild.alt = p[lang];
    cap.textContent = p[lang] + '  ·  ' + (pos + 1) + ' / ' + list.length;
  }
  function openLb(i) { pos = Math.max(0, i); lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = 'hidden'; renderLb(); document.getElementById('lb-x').focus(); }
  function closeLb() { lb.hidden = true; stage.innerHTML = ''; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  function step(d) { var n = visible().length; pos = (pos + d + n) % n; renderLb(); }
  document.getElementById('lb-x').addEventListener('click', closeLb);
  document.getElementById('lb-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null;
  });


  /* ================= GOOGLE REVIEWS (Google Business Profile via /api/google-reviews) ================= */
  var GR_TXT = {
    en: { based: 'Based on {n} Google reviews', none: 'Google Business Profile', loading: 'Loading Google reviews…', more: 'Read more', less: 'Show less', on: 'on Google' },
    es: { based: 'Basado en {n} reseñas de Google', none: 'Perfil de Empresa de Google', loading: 'Cargando reseñas de Google…', more: 'Leer más', less: 'Ver menos', on: 'en Google' }
  };
  var grSec = document.getElementById('google-reviews');
  var grData = null, grState = 'idle';
  function grEsc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function grStars(n) { var r = Math.round(n || 0), s = ''; for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= r ? 'on' : '') + '">★</i>'; return s; }
  function grLinks(placeId) {
    var q = encodeURIComponent(grSec.dataset.query);
    var cid = grSec.dataset.cid;
    var all = (grData && grData.mapsUri) || (cid ? 'https://www.google.com/maps?cid=' + cid : (placeId ? 'https://www.google.com/maps/search/?api=1&query=' + q + '&query_place_id=' + placeId : 'https://www.google.com/maps/search/?api=1&query=' + q));
    var write = placeId ? 'https://search.google.com/local/writereview?placeid=' + placeId : 'https://www.google.com/maps/search/?api=1&query=' + q;
    document.getElementById('gr-all').href = all;
    document.getElementById('gr-write').href = write;
  }
  function grFallback() {
    grState = 'fallback';
    var placeId = grSec.dataset.placeId;
    document.getElementById('gr-list').innerHTML = '';
    document.getElementById('gr-fallback').hidden = false;
    var map = document.getElementById('gr-map');
    if (!map.src) map.src = 'https://www.google.com/maps?q=' + encodeURIComponent(grSec.dataset.query) + (grSec.dataset.ll ? '&ll=' + grSec.dataset.ll + '&z=16' : '') + '&output=embed';
    document.getElementById('gr-rating').textContent = '';
    document.getElementById('gr-stars').style.display = 'none';
    document.getElementById('gr-count').textContent = GR_TXT[lang].none;
    grLinks(placeId);
  }
  function grRender() {
    if (grState === 'fallback') { grFallback(); return; }
    if (!grData) { document.getElementById('gr-count').textContent = GR_TXT[lang].loading; return; }
    var d = grData, T = GR_TXT[lang];
    document.getElementById('gr-fallback').hidden = true;
    document.getElementById('gr-rating').textContent = d.rating ? d.rating.toFixed(1) : '—';
    var st = document.getElementById('gr-stars'); st.style.display = ''; st.innerHTML = grStars(d.rating);
    document.getElementById('gr-count').textContent = T.based.replace('{n}', (d.count || 0).toLocaleString('en-US'));
    var list = document.getElementById('gr-list');
    list.innerHTML = d.reviews.map(function (r) {
      var long = r.text.length > 260;
      var initial = grEsc((r.author || '?').trim().charAt(0).toUpperCase());
      var avatar = r.photo ? '<img src="' + grEsc(r.photo) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : '<span>' + initial + '</span>';
      var name = r.authorUri ? '<a href="' + grEsc(r.authorUri) + '" target="_blank" rel="noopener nofollow">' + grEsc(r.author) + '</a>' : grEsc(r.author);
      return '<article class="gr-card">' +
        '<header><div class="gr-av">' + avatar + '</div><div><b>' + name + '</b><small>' + grEsc(r.time) + '</small></div>' +
        '<svg class="g-mini" viewBox="0 0 48 48" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg></header>' +
        '<div class="gr-stars sm">' + grStars(r.rating) + '</div>' +
        '<p class="gr-text' + (long ? ' clamp' : '') + '">' + grEsc(r.text) + '</p>' +
        (long ? '<button type="button" class="gr-more">' + T.more + '</button>' : '') +
        (r.reviewUri ? '<a class="gr-src" href="' + grEsc(r.reviewUri) + '" target="_blank" rel="noopener">' + T.on + ' ↗</a>' : '') +
        '</article>';
    }).join('');
    grLinks(d.placeId);
  }
  document.getElementById('gr-list').addEventListener('click', function (e) {
    var b = e.target.closest('.gr-more'); if (!b) return;
    var p = b.previousElementSibling, open = p.classList.toggle('clamp');
    b.textContent = open ? GR_TXT[lang].more : GR_TXT[lang].less;
  });
  function grLoad() {
    if (grState !== 'idle') return; grState = 'loading';
    if (location.protocol === 'file:') { grFallback(); return; }
    fetch('/api/google-reviews?lang=' + lang, { headers: { 'Accept': 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        if (!d || !d.configured || !d.reviews) { if (d && d.placeId) grSec.dataset.placeId = d.placeId; grFallback(); return; }
        grData = d; grState = 'ready'; grRender();
      })
      .catch(grFallback);
  }
  grLinks(grSec.dataset.placeId);
  if ('IntersectionObserver' in window) {
    var grIO = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { grIO.disconnect(); grLoad(); } }, { rootMargin: '300px 0px' });
    grIO.observe(grSec);
  } else grLoad();

  /* ================= FORM (Cloudflare Email → FormSubmit → mailto) + WhatsApp ================= */
  var form = document.getElementById('form'), msg = document.getElementById('form-msg');
  function val(id) { return document.getElementById(id).value.trim(); }
  function data() {
    return { property: val('pt'), service: val('cs'), name: val('nm'), phone: val('ph'), email: val('em'), location: val('lc'), area: val('ar'), notes: val('nt') };
  }
  function summary(d) {
    var es = lang === 'es';
    return (es ? 'Solicitud de presupuesto gratis' : 'Free estimate request') + '\n\n' +
      (es ? 'Nombre: ' : 'Name: ') + d.name + '\n' + (es ? 'Teléfono: ' : 'Phone: ') + d.phone + '\n' +
      'Email: ' + (d.email || '-') + '\n' + (es ? 'Ubicación: ' : 'Location: ') + d.location + '\n' +
      (es ? 'Propiedad: ' : 'Property: ') + d.property + '\n' + (es ? 'Servicio: ' : 'Service: ') + d.service + '\n' +
      (es ? 'Área: ' : 'Area: ') + (d.area ? d.area + ' sq ft' : '-') + '\n' + (es ? 'Detalles: ' : 'Details: ') + (d.notes || '-');
  }
  // Fallback that always works: open the visitor's email app with the request already written.
  function openMail(d) {
    var subject = 'Free Estimate Request - ' + d.name + ' (' + d.location + ')';
    window.location.href = 'mailto:aawoodflooring22@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summary(d));
  }
  function showFallback(kind, d) {
    msg.className = 'form-msg';
    msg.textContent = MSG[lang][kind];
    openMail(d);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (document.getElementById('hp').value) return;
    var d = data(); msg.className = 'form-msg';
    if (!d.name || !d.phone || !d.location) { msg.textContent = MSG[lang].req; return; }
    // Opened as a local file (double-click): no server to send through, go straight to email.
    if (location.protocol === 'file:') { showFallback('local', d); return; }
    msg.textContent = MSG[lang].sending;
    var btn = form.querySelector('[type=submit]'); btn.disabled = true;
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var sig = ctrl ? ctrl.signal : undefined;
    function post(url, body) {
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, signal: sig, body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); });
    }
    // 1) Our own server (Cloudflare Email Routing)
    post('/api/estimate', {
      name: d.name, phone: d.phone, email: d.email, property: d.property, service: d.service,
      location: d.location, area: d.area, notes: d.notes, lang: lang
    }).then(function (res) {
      if (res.ok && res.j.ok === true) return true;
      throw new Error(res.j.error || 'estimate');
    }).catch(function () {
      // 2) Backup: FormSubmit (already activated for aawoodflooring22@gmail.com)
      return post('https://formsubmit.co/ajax/aawoodflooring22@gmail.com', {
        name: d.name, phone: d.phone, email: d.email || 'Not provided', property_type: d.property, service: d.service,
        location: d.location, square_footage: d.area ? d.area + ' sq ft' : 'Not specified', notes: d.notes || 'None',
        language: lang.toUpperCase(), _subject: 'New Free Estimate Request - ' + d.name + ' (' + d.location + ')', _template: 'table', _captcha: 'false'
      }).then(function (res) {
        if (res.ok && String(res.j.success) === 'true') return true;
        throw new Error(res.j.message || 'formsubmit');
      });
    }).then(function () {
      track('generate_lead', { method: 'form' }); msg.className = 'form-msg ok'; msg.textContent = MSG[lang].ok; form.reset();
    }).catch(function () { showFallback('fail', d); })
      .then(function () { clearTimeout(timer); btn.disabled = false; });
  });
  document.getElementById('wa').addEventListener('click', function () {
    var d = data();
    var t = (lang === 'es' ? 'Hola A&A Wood Floors! Quiero solicitar un presupuesto gratis a domicilio:\n\n' : 'Hello A&A Wood Floors! I would like to request a free on-site estimate:\n\n') +
      '• Name: ' + (d.name || '-') + '\n• Phone: ' + (d.phone || '-') + '\n• Location: ' + (d.location || '-') +
      '\n• Property: ' + d.property + '\n• Service: ' + d.service + '\n• Area: ' + (d.area ? d.area + ' sq ft' : '-') + (d.notes ? '\n• Details: ' + d.notes : '');
    window.open('https://wa.me/19179304105?text=' + encodeURIComponent(t), '_blank', 'noopener');
  });

  /* ================= REVEAL ON SCROLL ================= */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.sec-top, .stat, .svc-ui, .studio, .step, .est, .t-wrap, .about > *, .loc, .faq, .contact').forEach(function (el) {
      el.classList.add('reveal'); io.observe(el);
    });
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  // GA4 lead tracking: form, WhatsApp, phone and email clicks
  function track(name, params) { try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (a.hasAttribute('data-nolead')) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp/i.test(h)) track('generate_lead', { method: 'whatsapp' });
    else if (/^tel:/i.test(h)) track('generate_lead', { method: 'phone' });
    else if (/^mailto:/i.test(h)) track('generate_lead', { method: 'email' });
  });
  // English always first on /; the /es/ page starts in Spanish
  setLang(document.documentElement.getAttribute('data-start') === 'es' ? 'es' : 'en');
})();
