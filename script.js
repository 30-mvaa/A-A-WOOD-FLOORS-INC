/**
 * A&A Wood Flooring, Inc. | USA
 * Production-Ready JavaScript Engine
 * 
 * Features:
 * 1. Estimator Calculator with preliminary disclaimer & form synchronization
 * 2. Form submission via FormSubmit AJAX with validation, anti-spam, and graceful fallback
 * 3. Direct WhatsApp messaging with complete customer lead parameters
 * 4. FAQ Accordion with accessible ARIA state management
 * 5. Project Portfolio Filtering with smooth micro-transitions
 * 6. Mobile Drawer Navigation & Backdrop Control
 * 7. Google Analytics 4 (GA4) Event Dispatcher
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ========================================================================
  // GA4 Event Tracking Helper (Safe execution without throwing errors)
  // ========================================================================
  function trackEvent(eventName, eventParams) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, eventParams || {});
    }
  }

  // Track phone clicks
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackEvent('click_phone', { phone_number: link.getAttribute('href') });
    });
  });

  // Track email clicks
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackEvent('click_email', { email_address: link.getAttribute('href') });
    });
  });

  // ========================================================================
  // 1. Cost Estimator Calculator & Form Synchronization
  // ========================================================================
  const rng = document.getElementById('rng');
  const sfNum = document.getElementById('sf-num');
  const svc = document.getElementById('svc');
  const sfDisplay = document.getElementById('sf');
  const outDisplay = document.getElementById('out');
  const lockBtn = document.getElementById('btn-lock-est');

  function formatMoney(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function getSelectedServiceName() {
    if (!svc || svc.selectedIndex < 0) return 'Flooring Service';
    return svc.options[svc.selectedIndex].text;
  }

  function calculateEstimate() {
    if (!svc || !rng) return;
    const priceRates = svc.value.split(',').map(Number);
    const sqft = Number(rng.value) || 0;

    if (sfDisplay) sfDisplay.textContent = sqft.toLocaleString('en-US');
    if (sfNum && Number(sfNum.value) !== sqft) sfNum.value = sqft;

    const minTotal = priceRates[0] * sqft;
    const maxTotal = priceRates[1] * sqft;
    if (outDisplay) {
      outDisplay.textContent = `${formatMoney(minTotal)} – ${formatMoney(maxTotal)}`;
    }
  }

  if (rng && svc) {
    rng.addEventListener('input', function () {
      calculateEstimate();
      trackEvent('use_estimator', { action: 'slider_change', sqft: rng.value });
    });
    svc.addEventListener('change', function () {
      calculateEstimate();
      trackEvent('use_estimator', { action: 'service_change', service: getSelectedServiceName() });
    });
  }

  if (sfNum) {
    sfNum.addEventListener('input', function () {
      let val = Number(sfNum.value);
      if (val < 0) val = 0;
      if (rng) rng.value = Math.min(val, 4000);
      calculateEstimate();
    });
  }

  // Quick Preset Chips (200, 1200, 3500)
  document.querySelectorAll('.est .chips button').forEach(function (button) {
    button.addEventListener('click', function () {
      const val = Number(button.dataset.v);
      if (rng) rng.value = val;
      if (sfNum) sfNum.value = val;
      calculateEstimate();
      trackEvent('use_estimator', { action: 'preset_click', sqft: val });
    });
  });

  // Lock In Estimate -> Pre-fill Contact Form
  if (lockBtn) {
    lockBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const sqft = rng ? rng.value : '850';
      const svcName = getSelectedServiceName();
      const priceText = outDisplay ? outDisplay.textContent : '';

      const areaInput = document.getElementById('ar');
      const serviceSelect = document.getElementById('cs');
      const notesTextarea = document.getElementById('nt');
      const formEl = document.getElementById('f');

      if (areaInput) areaInput.value = sqft;
      if (serviceSelect) {
        const firstWord = svcName.split(' ')[0].toLowerCase();
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].text.toLowerCase().includes(firstWord)) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
      if (notesTextarea) {
        const estSummary = `[Preliminary Estimate] Selected Service: ${svcName} | Size: ${sqft} sq ft | Projected Investment: ${priceText}\n`;
        if (!notesTextarea.value.includes('[Preliminary Estimate]')) {
          notesTextarea.value = estSummary + notesTextarea.value;
        }
      }

      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        formEl.classList.add('highlighted');
        setTimeout(function () {
          formEl.classList.remove('highlighted');
        }, 2500);
      }

      trackEvent('use_estimator', { action: 'lock_estimate', sqft: sqft, service: svcName });
    });
  }

  // Run initial calculation
  calculateEstimate();

  // ========================================================================
  // 2. Project Portfolio Category Filters
  // ========================================================================
  const filterButtons = document.querySelectorAll('#flt button');
  const projectCards = document.querySelectorAll('#pj .card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');

      const filterCat = btn.dataset.f;

      projectCards.forEach(function (card) {
        const cardCat = card.dataset.c;
        if (!filterCat || cardCat === filterCat) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(8px)';
          setTimeout(function () {
            card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.display = 'none';
        }
      });

      trackEvent('filter_projects', { category: filterCat || 'all' });
    });
  });

  // ========================================================================
  // 3. Mobile Navigation Drawer & Backdrop
  // ========================================================================
  const nav = document.querySelector('nav');
  const navToggle = document.getElementById('nav-toggle');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navLinks = document.querySelectorAll('nav ul a');

  function toggleMobileNav() {
    if (!nav) return;
    const isOpen = nav.classList.toggle('open');
    if (navToggle) {
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (navBackdrop) {
      navBackdrop.classList.toggle('active', isOpen);
    }
  }

  function closeMobileNav() {
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (navToggle) {
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
      if (navBackdrop) {
        navBackdrop.classList.remove('active');
      }
    }
  }

  if (navToggle) navToggle.addEventListener('click', toggleMobileNav);
  if (navBackdrop) navBackdrop.addEventListener('click', closeMobileNav);
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  // ========================================================================
  // 4. FAQ Accordion Interaction
  // ========================================================================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('open');

      // Optional: Collapse siblings for clean accordion
      document.querySelectorAll('.faq-item').forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
          const otherBtn = otherItem.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', (!isOpen).toString());

      if (!isOpen) {
        trackEvent('view_faq', { question: btn.textContent.trim() });
      }
    });
  });

  // ========================================================================
  // 5. Contact Form Handling (FormSubmit AJAX + Fallback)
  // ========================================================================
  const contactForm = document.getElementById('f');
  const whatsappBtn = document.getElementById('btn-whatsapp');
  const formFeedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('btn-submit');

  function getFormData() {
    const getVal = function (id) {
      const el = document.getElementById(id);
      return el ? el.value.trim() : '';
    };

    return {
      property: getVal('pt'),
      name: getVal('nm'),
      phone: getVal('ph'),
      email: getVal('em'),
      location: getVal('lc'),
      area: getVal('ar'),
      notes: getVal('nt'),
      honey: getVal('hp_field') // Honeypot anti-spam
    };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const d = getFormData();

      // Bot spam check
      if (d.honey && d.honey.length > 0) {
        console.warn('Spam detected via honeypot.');
        return;
      }

      // Basic client-side validation
      if (!d.name || !d.phone || !d.location) {
        alert('Please fill out all required fields: Name, Phone Number, and Project Location.');
        return;
      }

      // Enter loading state
      if (submitBtn) {
        submitBtn.classList.add('is-loading');
        submitBtn.disabled = true;
      }

      // Prepare payload for FormSubmit AJAX endpoint
      const payload = {
        name: d.name,
        phone: d.phone,
        email: d.email || 'Not provided',
        property_type: d.property,
        location: d.location,
        square_footage: d.area ? d.area + ' sq ft' : 'Not specified',
        notes: d.notes || 'None',
        _subject: `New Free Estimate Request - ${d.name} (${d.location})`,
        _template: 'table'
      };

      // Send to FormSubmit endpoint asynchronously
      fetch('https://formsubmit.co/ajax/aawoodflooring22@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        if (submitBtn) {
          submitBtn.classList.remove('is-loading');
          submitBtn.disabled = false;
        }

        if (formFeedback) {
          formFeedback.classList.remove('error');
          formFeedback.classList.add('show');
          formFeedback.innerHTML = `✅ <b>Thank you, ${d.name}!</b> Your estimate request has been received.<br>An estimator will review your details and call you at <b>${d.phone}</b> to schedule your complimentary visit.`;
          formFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        trackEvent('generate_lead', {
          method: 'formsubmit_ajax',
          location: d.location,
          service: d.property
        });

        contactForm.reset();
        calculateEstimate();
      })
      .catch(function (error) {
        console.error('Form submission network error:', error);
        if (submitBtn) {
          submitBtn.classList.remove('is-loading');
          submitBtn.disabled = false;
        }

        // Graceful fallback to mailto
        if (formFeedback) {
          formFeedback.classList.add('show', 'error');
          formFeedback.innerHTML = `⚠️ <b>Note:</b> Submission could not reach server. Opening email draft as backup, or contact us directly at <a href="tel:+19179304105"><b>(917) 930-4105</b></a> or via WhatsApp.`;
        }

        const subject = `Free Estimate Request - ${d.name} (${d.location})`;
        const body =
          `A&A Wood Floors Estimate Request:\n\n` +
          `• Name: ${d.name}\n` +
          `• Phone: ${d.phone}\n` +
          `• Email: ${d.email}\n` +
          `• Location: ${d.location}\n` +
          `• Property Type: ${d.property}\n` +
          `• Approx Area: ${d.area} sq ft\n\n` +
          `• Project Details:\n${d.notes}\n`;

        window.location.href = `mailto:aawoodflooring22@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      });
    });
  }

  // ========================================================================
  // 6. Direct WhatsApp Lead Submission
  // ========================================================================
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      const d = getFormData();
      const text =
        `Hello A&A Wood Floors! I would like to request a free on-site estimate:\n\n` +
        `• Name: ${d.name || '[My Name]'}\n` +
        `• Phone: ${d.phone || '[My Phone]'}\n` +
        `• Location: ${d.location || '[City / ZIP]'}\n` +
        `• Property: ${d.property || 'Residential'}\n` +
        `• Approx Area: ${d.area ? d.area + ' sq ft' : 'To be measured'}\n` +
        (d.notes ? `• Details: ${d.notes}\n` : '');

      const waUrl = `https://wa.me/19179304105?text=${encodeURIComponent(text)}`;
      trackEvent('click_whatsapp', {
        action: 'send_quote_whatsapp',
        has_details: Boolean(d.name)
      });
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // ========================================================================
  // 7. Automatic Infinite Photo Carousel & Lightbox (assets/imagenes/)
  // ========================================================================
  const carouselViewport = document.getElementById('aa-carousel-viewport');
  const carouselTrack = document.getElementById('aa-carousel-track');
  const carouselDotsWrap = document.getElementById('aa-carousel-dots');
  const carouselCounter = document.getElementById('aa-carousel-counter');
  const prevBtn = document.getElementById('aa-prev-btn');
  const nextBtn = document.getElementById('aa-next-btn');

  const isEs = (document.documentElement.lang || '').toLowerCase().startsWith('es');

  const PORTFOLIO_PHOTOS = [
    { file: 'termininado1.jpg', en: 'Finished Hardwood Craftsmanship', es: 'Piso de Madera Terminado' },
    { file: 'Unknown.jpg', en: 'Custom Wood Flooring Project', es: 'Instalación de Madera Fina' },
    { file: 'Unknown-.jpg', en: 'Precision Flooring Finish', es: 'Acabado de Alta Precisión' },
    { file: 'Unknown--.jpg', en: 'Artisan Hardwood Detail', es: 'Detalle Artesanal en Madera' },
    { file: 'Unknown1.jpg', en: 'Refinished Wood Surface', es: 'Superficie Restaurada y Sellada' },
    { file: 'Unknown2.jpg', en: 'Seamless Plank Alignment', es: 'Alineación Perfecta de Tablas' },
    { file: 'Unknown3.jpg', en: 'Residential Wood Installation', es: 'Instalación Residencial de Lujo' },
    { file: 'Unknown-2.jpg', en: 'Wide-Plank Flooring Finish', es: 'Piso de Madera de Tabla Ancha' },
    { file: 'Unknown-3.jpg', en: 'Natural Grain Preservation', es: 'Veta Natural Protegida' },
    { file: 'Unknown-4.jpg', en: 'Custom Staining & Sealing', es: 'Tinte y Sellado Personalizado' },
    { file: 'Unknown-5.jpg', en: 'Staircase & Trim Joinery', es: 'Carpintería en Escaleras y Molduras' },
    { file: 'Unknown-6.jpg', en: 'Dustless Sanding Result', es: 'Resultado de Lijado sin Polvo' },
    { file: 'Unknown-7.jpg', en: 'Handcrafted Floor Border', es: 'Bordes y Transiciones Artesanales' },
    { file: 'Unknown-8.jpg', en: 'Satin Polyurethane Coat', es: 'Barniz Satinado de Alto Tráfico' },
    { file: 'Unknown-9.jpg', en: 'Completed Tri-State Project', es: 'Proyecto Completado en NY • NJ • CT' }
  ];

  if (carouselViewport && carouselTrack) {
    const totalPhotos = PORTFOLIO_PHOTOS.length;
    const zoomIconSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zm.5-7H9v2H7v1h2v2h1v-2h2V9h-2V7z"/></svg>';

    // Build duplicated track [Set A, Set B] for mathematically seamless infinite loop
    const trackFragment = document.createDocumentFragment();
    for (let cycle = 0; cycle < 2; cycle++) {
      PORTFOLIO_PHOTOS.forEach(function (photo, idx) {
        const title = isEs ? photo.es : photo.en;
        const slide = document.createElement('article');
        slide.className = 'aa-slide';
        slide.setAttribute('data-index', String(idx));
        if (cycle === 1) {
          slide.setAttribute('aria-hidden', 'true');
        }

        const media = document.createElement('div');
        media.className = 'aa-slide-media';
        media.setAttribute('role', 'button');
        media.setAttribute('tabindex', cycle === 0 ? '0' : '-1');
        media.setAttribute('aria-label', (isEs ? 'Ampliar foto: ' : 'Enlarge photo: ') + title);

        const img = document.createElement('img');
        img.src = '/assets/imagenes/' + photo.file;
        img.alt = title + ' — A&A Wood Flooring, Inc.';
        img.loading = 'eager';
        img.decoding = 'async';
        img.draggable = false;

        const zoomBadge = document.createElement('span');
        zoomBadge.className = 'aa-slide-zoom';
        zoomBadge.innerHTML = zoomIconSvg;

        media.appendChild(img);
        media.appendChild(zoomBadge);

        const caption = document.createElement('div');
        caption.className = 'aa-slide-caption';
        caption.innerHTML =
          '<span class="aa-slide-title">' + title + '</span>' +
          '<span class="aa-slide-tag">#' + String(idx + 1).padStart(2, '0') + '</span>';

        slide.appendChild(media);
        slide.appendChild(caption);
        trackFragment.appendChild(slide);
      });
    }
    carouselTrack.appendChild(trackFragment);

    // Build indicator dots
    const dotButtons = [];
    if (carouselDotsWrap) {
      const dotsFragment = document.createDocumentFragment();
      PORTFOLIO_PHOTOS.forEach(function (photo, idx) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'aa-dot' + (idx === 0 ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
        dot.setAttribute('aria-label', (isEs ? 'Ir a la imagen ' : 'Go to slide ') + (idx + 1));
        dot.addEventListener('click', function () {
          jumpToSlide(idx);
        });
        dotButtons.push(dot);
        dotsFragment.appendChild(dot);
      });
      carouselDotsWrap.appendChild(dotsFragment);
    }

    // Create Lightbox singleton in DOM
    const lightbox = document.createElement('div');
    lightbox.id = 'aa-lightbox';
    lightbox.className = 'aa-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', isEs ? 'Visor de fotografía ampliada' : 'Enlarged project photograph viewer');
    lightbox.innerHTML =
      '<button type="button" class="aa-lightbox-close" aria-label="' + (isEs ? 'Cerrar visor' : 'Close viewer') + '">&times;</button>' +
      '<button type="button" class="aa-lightbox-nav prev" aria-label="' + (isEs ? 'Foto anterior' : 'Previous photo') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg></button>' +
      '<div class="aa-lightbox-inner">' +
        '<img class="aa-lightbox-img" src="" alt="">' +
        '<div class="aa-lightbox-meta">' +
          '<span class="aa-lightbox-count"></span>' +
          '<span class="aa-lightbox-title"></span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="aa-lightbox-nav next" aria-label="' + (isEs ? 'Siguiente foto' : 'Next photo') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z"/></svg></button>';
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('.aa-lightbox-img');
    const lbCount = lightbox.querySelector('.aa-lightbox-count');
    const lbTitle = lightbox.querySelector('.aa-lightbox-title');
    const lbClose = lightbox.querySelector('.aa-lightbox-close');
    const lbPrev = lightbox.querySelector('.aa-lightbox-nav.prev');
    const lbNext = lightbox.querySelector('.aa-lightbox-nav.next');

    // Continuous Carousel State
    let scrollX = 0;
    let singleSetWidth = 0;
    let stepWidth = 296;
    let pendingGlide = 0;
    let isHovered = false;
    let isFocused = false;
    let isDragging = false;
    let isLightboxOpen = false;
    let pauseUntil = 0;
    let suppressClickUntil = 0;
    let currentDotIndex = 0;
    let lightboxIndex = 0;
    let lastFocusedElement = null;
    let lastFrameTime = performance.now();

    const AUTO_SCROLL_PX_PER_SEC = 38;

    function measureTrack() {
      const slides = carouselTrack.children;
      if (slides.length >= totalPhotos + 1) {
        const cycleWidth = slides[totalPhotos].offsetLeft - slides[0].offsetLeft;
        if (cycleWidth > 0) {
          singleSetWidth = cycleWidth;
          stepWidth = singleSetWidth / totalPhotos;
        }
      }
    }

    function normalizeScroll() {
      if (singleSetWidth <= 0) return;
      while (scrollX >= singleSetWidth) scrollX -= singleSetWidth;
      while (scrollX < 0) scrollX += singleSetWidth;
    }

    function updateActiveIndicators() {
      if (stepWidth <= 0) return;
      const idx = Math.round(scrollX / stepWidth) % totalPhotos;
      if (idx !== currentDotIndex) {
        currentDotIndex = idx;
        if (carouselCounter) {
          carouselCounter.textContent = (idx + 1) + ' / ' + totalPhotos;
        }
        dotButtons.forEach(function (dot, dIdx) {
          const isActive = dIdx === idx;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
      }
    }

    function pauseTemporarily(ms) {
      pauseUntil = Math.max(pauseUntil, performance.now() + ms);
    }

    function stepCarousel(direction) {
      measureTrack();
      pendingGlide += direction * stepWidth;
      pauseTemporarily(1800);
    }

    function jumpToSlide(targetIdx) {
      measureTrack();
      if (singleSetWidth <= 0) return;
      const targetX = targetIdx * stepWidth;
      let diff = targetX - scrollX;
      if (diff > singleSetWidth / 2) diff -= singleSetWidth;
      if (diff < -singleSetWidth / 2) diff += singleSetWidth;
      pendingGlide = diff;
      pauseTemporarily(2000);
    }

    function renderLightboxFrame(idx) {
      lightboxIndex = ((idx % totalPhotos) + totalPhotos) % totalPhotos;
      const photo = PORTFOLIO_PHOTOS[lightboxIndex];
      const title = isEs ? photo.es : photo.en;
      lbImg.src = '/assets/imagenes/' + photo.file;
      lbImg.alt = title + ' — A&A Wood Flooring, Inc.';
      lbCount.textContent = (lightboxIndex + 1) + ' / ' + totalPhotos;
      lbTitle.textContent = title;
    }

    function openLightbox(idx) {
      lastFocusedElement = document.activeElement;
      isLightboxOpen = true;
      renderLightboxFrame(idx);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      lbClose.focus();
      trackEvent('view_portfolio_photo', { photo: PORTFOLIO_PHOTOS[lightboxIndex].file });
    }

    function closeLightbox() {
      if (!isLightboxOpen) return;
      isLightboxOpen = false;
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      pauseTemporarily(900);
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    // Bind manual carousel controls
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        stepCarousel(-1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        stepCarousel(1);
      });
    }

    // Bind slide clicks and keyboard Enter/Space to open Lightbox
    carouselTrack.addEventListener('click', function (e) {
      if (Date.now() < suppressClickUntil) return;
      const media = e.target.closest('.aa-slide-media');
      if (!media) return;
      const slide = media.closest('.aa-slide');
      if (!slide) return;
      const idx = Number(slide.getAttribute('data-index')) || 0;
      openLightbox(idx);
    });

    carouselTrack.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const media = e.target.closest('.aa-slide-media');
        if (!media) return;
        e.preventDefault();
        const slide = media.closest('.aa-slide');
        const idx = slide ? Number(slide.getAttribute('data-index')) || 0 : 0;
        openLightbox(idx);
      }
    });

    // Keyboard navigation on viewport
    carouselViewport.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepCarousel(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepCarousel(1);
      }
    });

    // Hover & focus pause/resume (mouse only for hover so touch taps do not stick)
    carouselViewport.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') isHovered = true;
    });
    carouselViewport.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') isHovered = false;
    });
    carouselViewport.addEventListener('focusin', function () {
      isFocused = true;
    });
    carouselViewport.addEventListener('focusout', function () {
      isFocused = false;
    });

    // Smooth touch & mouse drag support
    let pointerDown = false;
    let startX = 0;
    let startY = 0;
    let lastClientX = 0;
    let dragDistance = 0;
    let horizontalLock = null;

    carouselViewport.addEventListener('pointerdown', function (e) {
      if (e.button && e.button !== 0) return;
      measureTrack();
      pointerDown = true;
      startX = e.clientX;
      startY = e.clientY;
      lastClientX = e.clientX;
      dragDistance = 0;
      horizontalLock = null;
    });

    window.addEventListener('pointermove', function (e) {
      if (!pointerDown) return;
      const totalDx = e.clientX - startX;
      const totalDy = e.clientY - startY;

      if (horizontalLock === null) {
        if (Math.abs(totalDx) > 6 || Math.abs(totalDy) > 6) {
          horizontalLock = Math.abs(totalDx) > Math.abs(totalDy);
          if (!horizontalLock) {
            pointerDown = false;
            return;
          }
          isDragging = true;
          pendingGlide = 0;
          carouselViewport.classList.add('is-dragging');
        } else {
          return;
        }
      }

      const delta = e.clientX - lastClientX;
      lastClientX = e.clientX;
      dragDistance += Math.abs(delta);
      scrollX -= delta;
      normalizeScroll();
      carouselTrack.style.transform = 'translate3d(' + (-scrollX).toFixed(2) + 'px, 0, 0)';
      updateActiveIndicators();
    });

    function endDrag() {
      if (!pointerDown && !isDragging) return;
      pointerDown = false;
      if (isDragging) {
        isDragging = false;
        carouselViewport.classList.remove('is-dragging');
        if (dragDistance > 8) {
          suppressClickUntil = Date.now() + 260;
        }
        pauseTemporarily(1800);
      }
    }

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Lightbox events
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () {
      renderLightboxFrame(lightboxIndex - 1);
    });
    lbNext.addEventListener('click', function () {
      renderLightboxFrame(lightboxIndex + 1);
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!isLightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') renderLightboxFrame(lightboxIndex - 1);
      else if (e.key === 'ArrowRight') renderLightboxFrame(lightboxIndex + 1);
    });

    // Main smooth animation loop (continuous automatic horizontal scroll)
    function animateCarousel(now) {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (singleSetWidth <= 0) {
        measureTrack();
      }

      if (singleSetWidth > 0 && !isDragging && !isLightboxOpen) {
        if (Math.abs(pendingGlide) > 0.35) {
          const step = pendingGlide * Math.min(1, dt * 10);
          scrollX += step;
          pendingGlide -= step;
        } else {
          if (pendingGlide !== 0) {
            scrollX += pendingGlide;
            pendingGlide = 0;
          }
          if (!isHovered && !isFocused && now >= pauseUntil) {
            scrollX += AUTO_SCROLL_PX_PER_SEC * dt;
          }
        }

        normalizeScroll();
        carouselTrack.style.transform = 'translate3d(' + (-scrollX).toFixed(2) + 'px, 0, 0)';
        updateActiveIndicators();
      }

      requestAnimationFrame(animateCarousel);
    }

    window.addEventListener('resize', measureTrack);
    measureTrack();
    requestAnimationFrame(animateCarousel);
  }

  // ========================================================================
  // 8. Project Video Gallery (assets/videos/)
  // ========================================================================
  const videoGrid = document.getElementById('aa-video-grid');

  const PORTFOLIO_VIDEOS = [
    { file: 'Unknown.mp4', poster: 'Unknown.jpg', en: 'Hardwood Craftsmanship Showcase', es: 'Exhibición de Pisos de Madera' },
    { file: 'Unknown-4.mp4', poster: 'Unknown-4.jpg', en: 'Refinishing & Stain Application', es: 'Restauración y Aplicación de Tinte' },
    { file: 'Unknown-5.mp4', poster: 'Unknown-5.jpg', en: 'Staircase & Flooring Precision', es: 'Precisión en Escaleras y Pisos' },
    { file: 'Unknown-6.mp4', poster: 'Unknown-6.jpg', en: 'HEPA Dustless Sanding Process', es: 'Lijado sin Polvo Tecnología HEPA' },
    { file: 'Unknown-3.mp4', poster: null, en: 'Custom Pattern Joinery', es: 'Uniones y Diseños a Medida' },
    { file: 'Unknown-7.mp4', poster: null, en: 'On-Site Wood Preparation', es: 'Preparación de Madera en Obra' },
    { file: 'Unknown-8.mp4', poster: null, en: 'Protective Polyurethane Finish', es: 'Sellado Protector de Poliuretano' },
    { file: 'Unknown-9.mp4', poster: null, en: 'Seamless Board Installation', es: 'Instalación Continua de Tablas' },
    { file: 'Unknown-10.mp4', poster: null, en: 'Detailed Edge & Trim Work', es: 'Detalles de Bordes y Molduras' },
    { file: 'Unknown-11.mp4', poster: null, en: 'Complete Floor Transformation', es: 'Transformación Completa de Piso' }
  ];

  if (videoGrid) {
    const playIconSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    const videosFragment = document.createDocumentFragment();
    const allVideoElements = [];
    const lazyPreviewVideos = [];

    PORTFOLIO_VIDEOS.forEach(function (item, idx) {
      const title = isEs ? item.es : item.en;
      const card = document.createElement('article');
      card.className = 'aa-video-card';

      const frame = document.createElement('div');
      frame.className = 'aa-video-frame';

      const video = document.createElement('video');
      video.className = 'aa-video-el';
      video.controls = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('controlsList', 'nodownload');
      video.preload = 'none';
      video.setAttribute('aria-label', title);

      if (item.poster) {
        video.poster = '/assets/videos/' + item.poster;
        video.src = '/assets/videos/' + item.file;
      } else {
        video.src = '/assets/videos/' + item.file + '#t=0.5';
        lazyPreviewVideos.push(video);
      }

      const playOverlay = document.createElement('button');
      playOverlay.type = 'button';
      playOverlay.className = 'aa-video-play-overlay';
      playOverlay.setAttribute('aria-label', (isEs ? 'Reproducir video: ' : 'Play video: ') + title);
      playOverlay.innerHTML = '<span class="aa-video-play-circle">' + playIconSvg + '</span>';

      playOverlay.addEventListener('click', function () {
        video.play().catch(function () {});
      });

      video.addEventListener('play', function () {
        card.classList.add('is-playing');
        // Ensure individual playback: pause other active videos
        allVideoElements.forEach(function (otherVideo) {
          if (otherVideo !== video && !otherVideo.paused) {
            otherVideo.pause();
          }
        });
        trackEvent('play_project_video', { video: item.file });
      });

      video.addEventListener('pause', function () {
        if (!video.seeking) {
          card.classList.remove('is-playing');
        }
      });

      video.addEventListener('ended', function () {
        card.classList.remove('is-playing');
      });

      allVideoElements.push(video);
      frame.appendChild(video);
      frame.appendChild(playOverlay);

      const meta = document.createElement('div');
      meta.className = 'aa-video-meta';
      meta.innerHTML =
        '<h4 class="aa-video-title">' + title + '</h4>' +
        '<span class="aa-video-badge">VIDEO ' + String(idx + 1).padStart(2, '0') + '</span>';

      card.appendChild(frame);
      card.appendChild(meta);
      videosFragment.appendChild(card);
    });

    videoGrid.appendChild(videosFragment);

    // Lazy-load metadata for posterless videos only when approaching viewport
    if (lazyPreviewVideos.length > 0) {
      if ('IntersectionObserver' in window) {
        const videoObserver = new IntersectionObserver(function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.preload = 'metadata';
              observer.unobserve(entry.target);
            }
          });
        }, { rootMargin: '350px 0px' });

        lazyPreviewVideos.forEach(function (vid) {
          videoObserver.observe(vid);
        });
      } else {
        lazyPreviewVideos.forEach(function (vid) {
          vid.preload = 'metadata';
        });
      }
    }
  }
});
