// ============================================================================
// BABESINCHENAI — Shared UI Components, Modals, Navigation & State
// ============================================================================

(function () {
  const DATA = window.BABES_DATA;
  const FAV_KEY = 'babesinchennai_favorites_v1';

  // Inline SVG Icons (crisp gold-themed vector icons, zero external CDN dependency)
  const ICONS = {
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    grid: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    gallery: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    crown: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
    info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    lock: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    star: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    lotus: `<svg width="34" height="22" viewBox="0 0 40 24" fill="none" stroke="#e6b85c" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 3 C23 8 24 14 20 20 C16 14 17 8 20 3 Z"/><path d="M20 20 C13 17 10 12 11 7 C15 10 18 14 20 20 Z"/><path d="M20 20 C27 17 30 12 29 7 C25 10 22 14 20 20 Z"/><path d="M20 20 C11 20 6 17 5 13 C10 14 15 16 20 20 Z"/><path d="M20 20 C29 20 34 17 35 13 C30 14 25 16 20 20 Z"/></svg>`
  };

  window.BABES_ICONS = ICONS;

  // Favorites Helpers
  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function toggleFavorite(id, btnEl) {
    const favs = getFavorites();
    const idx = favs.indexOf(id);
    let added = false;
    if (idx === -1) {
      favs.push(id);
      added = true;
    } else {
      favs.splice(idx, 1);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    document.querySelectorAll(`[data-fav-id="${id}"]`).forEach((el) => {
      el.classList.toggle('active', added);
    });
    if (btnEl) btnEl.classList.toggle('active', added);
    showToast(added ? 'Added to your favorites' : 'Removed from favorites');
  }

  window.toggleFavorite = toggleFavorite;
  window.getFavorites = getFavorites;

  // Toast Notification
  function showToast(message) {
    let toast = document.getElementById('babes-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'babes-toast';
      toast.className = 'toast-banner';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  window.showToast = showToast;

  // Render Model Card (Full-Image Editorial Luxury Layout + Vertical Split-Open Trigger)
  window.renderModelCard = function (model, options = {}) {
    const favs = getFavorites();
    const isFav = favs.includes(model.id);
    const mode = options.mode || 'directory';
    const badgeLabel = options.useMobileBadge ? model.mobileBadge : model.badge;
    const badgeIcon = badgeLabel === 'Verified' ? ICONS.check : ICONS.star;
    const profileUrl = `/profile/${encodeURIComponent(model.id)}`;
    const phoneRaw = DATA.brand.phoneRaw;
    const displayName = model.fullName || model.name;
    const waText = encodeURIComponent(`Hi BABESINCHENAI, I would like to check availability for ${displayName} (${model.area}).`);

    return `
      <article class="model-card lux-full-card" data-profile-img="${model.image}" data-profile-name="${displayName}">
        <div class="model-card-media" style="cursor:pointer;" onclick="triggerPhotoSplitNavigate(this.closest('.model-card'), '${profileUrl}', '${model.image}', '${displayName.replace(/'/g, "\\'")}')">
          <img src="${model.image}" alt="${model.name} — ${model.location}" loading="${options.eager ? 'eager' : 'lazy'}" ${options.eager ? 'fetchpriority="high"' : ''} decoding="async" />
          <div class="model-card-gradient"></div>
          ${mode !== 'gallery' ? `<span class="card-badge">${badgeIcon} ${badgeLabel}</span>` : ''}
          <button class="card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${model.id}" aria-label="Favorite ${model.name}" onclick="event.stopPropagation(); toggleFavorite('${model.id}', this)">
            ${ICONS.heart}
          </button>
        </div>
        <div class="model-card-overlay-body">
          <h3 class="model-card-name">
            <a href="${profileUrl}" data-photo-split="1">${model.name} <span>/ ${model.age}</span></a>
          </h3>
          <div class="model-card-meta">
            <span class="meta-loc">${ICONS.pin} ${model.location}</span>
            <span class="meta-nat">${model.nationality || 'Indian'}</span>
          </div>
          <div class="card-actions-wrap lux-inline-actions">
            <a href="${profileUrl}" data-photo-split="1" class="lux-view-profile-btn"><span class="card-btn-label">View </span>Profile<span class="card-btn-label"> →</span></a>
            <div class="card-contact-row lux-icon-pair">
              <a href="tel:+${phoneRaw}" class="lux-card-icon-btn" aria-label="Call ${model.name}" title="Call Now" onclick="event.stopPropagation()">
                ${ICONS.phone}
              </a>
              <a href="https://wa.me/${phoneRaw}?text=${waText}" target="_blank" rel="noopener" class="lux-card-icon-btn" aria-label="WhatsApp ${model.name}" title="WhatsApp" onclick="event.stopPropagation()">
                ${ICONS.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  };

  // Exact 58 Chennai Locations (Shared across Navigation Drawer, Locations Page & Models Area Profiles)
  window.BABES_LOCATIONS = [
    'Adyar', 'Alandur', 'Alwarpet', 'Anna Nagar', 'Arumbakkam', 'Ashok Nagar',
    'Besant Nagar', 'Chepauk', 'Chetput', 'Chitlapakkam', 'Chromepet', 'ECR Road',
    'Egmore', 'Near VGP Golden Beach', 'Gopalapuram', 'Guduvancheri', 'Guindy',
    'Injambakkam', 'Karapakkam', 'KK Nagar', 'Kottivakkam', 'Kovalam', 'Koyambedu',
    'Madipakkam', 'Mahabalipuram', 'Manapakkam', 'Medavakkam', 'Meenambakkam',
    'Mogappair', 'Mount Road', 'Mylapore', 'Nandanam', 'Navalur', 'Neelankarai',
    'Nungambakkam', 'OMR Road', 'Palavakkam', 'Pallavaram', 'Pallikaranai',
    "Parry's Corner", 'Perumbakkam', 'Perungalathur', 'Perungudi', 'Poonamallee',
    'Porur', 'Royapettah', 'Saidapet', 'Saligramam', 'Santhome', 'Sholinganallur',
    'Sowcarpet', 'T. Nagar', 'Tambaram', 'Teynampet', 'Thoraipakkam', 'Vadapalani',
    'Vandalur', 'Velachery'
  ];

  window.babesLocationSlug = function (name) {
    return String(name || '')
      .toLowerCase()
      .replace(/['’.]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  window.babesLocationFromSlug = function (slug) {
    const clean = String(slug || '').toLowerCase().replace(/^\/+|\/+$/g, '');
    return window.BABES_LOCATIONS.find((loc) => window.babesLocationSlug(loc) === clean) || '';
  };

  // Mount Shared Header, Drawer, Mobile Bottom Nav & Footer
  window.initLayout = function (activePage) {
    const headerMount = document.getElementById('site-header-mount');
    const footerMount = document.getElementById('site-footer-mount');

    const navLinks = [
      { id: 'home', label: 'Home', href: '/', icon: ICONS.home },
      { id: 'models', label: 'Models', href: '/models', icon: ICONS.grid },
      { id: 'about', label: 'About Us', href: '/about', icon: ICONS.info },
      { id: 'contact', label: 'Contact Us', href: '/contact', icon: ICONS.phone }
    ];

    if (headerMount) {
      if (activePage !== 'home') {
        document.body.classList.add('inner-page');
      }

      headerMount.innerHTML = `
        <header class="site-header" id="main-site-header">
          <div class="container header-inner">
            <div class="header-left-spacer" aria-hidden="true"></div>

            <a href="/" class="brand-logo-link" aria-label="${DATA.brand.name} Home">
              <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" class="brand-logo-img" />
            </a>

            <div class="header-right-menu">
              <button class="hamburger-btn" id="open-drawer-btn" aria-label="Open menu">
                ${ICONS.menu}
              </button>
            </div>
          </div>
        </header>

        <div class="luxury-menu-overlay" id="mobile-drawer" aria-label="Full Navigation Menu" onclick="if(event.target===this) closeDrawer()">
          <div class="luxury-menu-card">
            <button class="luxury-menu-close" id="close-drawer-btn" aria-label="Close menu">${ICONS.close}</button>
            <nav class="luxury-menu-links">
              <a href="/" class="${activePage === 'home' ? 'active' : ''}">Home</a>
              <a href="/services" class="${activePage === 'services' ? 'active' : ''}">Services</a>
              <a href="/models" class="${activePage === 'models' ? 'active' : ''}">Profiles</a>
              <div class="drawer-loc-accordion">
                <button type="button" class="drawer-loc-toggle ${activePage === 'location' ? 'active' : ''}" id="drawer-loc-toggle" aria-expanded="false">
                  <span>Locations</span>
                  <span class="drawer-loc-chevron">▾</span>
                </button>
                <div class="drawer-loc-list" id="drawer-loc-list">
                  <a href="/location" class="drawer-loc-all">All 58 Chennai Areas →</a>
                  ${window.BABES_LOCATIONS.map(
                    (loc) => `<a href="/location/${window.babesLocationSlug(loc)}" class="drawer-loc-item">${loc}</a>`
                  ).join('')}
                </div>
              </div>
              <a href="/why-us" class="${activePage === 'why-us' ? 'active' : ''}">Why Us</a>
              <a href="/blogs" class="${activePage === 'blogs' ? 'active' : ''}">Blogs</a>
              <a href="/faq" class="${activePage === 'faq' ? 'active' : ''}">FAQ</a>
              <a href="/about" class="${activePage === 'about' ? 'active' : ''}">About</a>
            </nav>
            <div class="luxury-menu-footer">
              <button class="btn-noir" style="width:100%;" onclick="closeDrawer(); openBookingModal()">
                Make Booking
              </button>
              <a href="https://wa.me/${DATA.brand.phoneRaw}" target="_blank" rel="noopener" class="showcase-btn-wa" style="width:100%; border-radius:0;">
                ${ICONS.whatsapp} WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      `;

      const drawer = document.getElementById('mobile-drawer');
      const openBtn = document.getElementById('open-drawer-btn');
      const closeBtn = document.getElementById('close-drawer-btn');
      const siteHeader = document.getElementById('main-site-header');

      window.closeDrawer = function () {
        drawer.classList.remove('open');
        document.body.style.overflow = '';
      };

      openBtn?.addEventListener('click', () => {
        drawer.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
      closeBtn?.addEventListener('click', window.closeDrawer);

      const locToggle = document.getElementById('drawer-loc-toggle');
      const locList = document.getElementById('drawer-loc-list');
      locToggle?.addEventListener('click', () => {
        const isOpen = locList.classList.toggle('open');
        locToggle.classList.toggle('open', isOpen);
        locToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      window.addEventListener('scroll', () => {
        if (!siteHeader) return;
        siteHeader.classList.toggle('scrolled', window.scrollY > 40);
      }, { passive: true });
    }

    // =========================================================================
    // UNIVERSAL LUXURY ANIMATION ENGINE (Works automatically on ALL pages)
    // =========================================================================
    if (!document.getElementById('scroll-progress-bar')) {
      const bar = document.createElement('div');
      bar.id = 'scroll-progress-bar';
      bar.className = 'scroll-progress-bar';
      document.body.appendChild(bar);
    }

    const progressBar = document.getElementById('scroll-progress-bar');
    const heroContentEl = document.querySelector('.up-hero-content, .page-hero-content');

    window.addEventListener(
      'scroll',
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (progressBar && docHeight > 0) {
          progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
        }
        // Subtle GPU parallax on hero text
        if (heroContentEl && scrollTop < 700) {
          heroContentEl.style.transform = `translate3d(0, ${scrollTop * 0.14}px, 0)`;
          heroContentEl.style.opacity = `${Math.max(0.25, 1 - scrollTop / 680)}`;
        }
      },
      { passive: true }
    );

    const LEFT_SELECTORS = '.split-media-col, .prior-date-photo, .about-photo-frame, .landmark-photo, .ivory-intro-title-wrap, .pricing-exp-card, .triptych-photo:first-child';
    const RIGHT_SELECTORS = '.split-text-col, .prior-date-grid > div:last-child, .landmark-body, .ivory-intro-copy, .pricing-rates-card, .triptych-photo:last-child, .companions-slider-stage, .profile-sticky-bio';
    const DROP_TOP_SELECTORS = '.section-header-center, .section-heading-wrap, .editorial-heading, .blush-marquee-heading, .models-pills-row, .models-results-bar, .mode-tabs-bar, .triptych-center';
    const POP_SELECTORS = '.rate-row-item, .profile-service-pill, .blush-acc-item, .contact-row-card, .spec-box, .about-feature-item, .trust-item, .exclusive-cta-banner, .similar-card';

    const AUTO_ANIMATE_SELECTORS = [
      '.reveal',
      '.reveal-left',
      '.reveal-right',
      '.reveal-down',
      '.reveal-pop',
      '.reveal-scale',
      '.model-card',
      '.editorial-service-card',
      '.why-pillar-card',
      '.about-intro-grid',
      '.landmark-banner',
      '.profile-info-box',
      '.pagination',
      LEFT_SELECTORS,
      RIGHT_SELECTORS,
      DROP_TOP_SELECTORS,
      POP_SELECTORS
    ].join(',');

    // Re-trigger animations EVERY TIME elements enter/leave viewport while scrolling up or down
    let revealObserver = null;
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            } else {
              // Reset once scrolled well out of view so it animates fresh on next scroll
              entry.target.classList.remove('visible');
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -16px 0px' }
      );
    }

    function registerAnimations(root = document) {
      const targets = root.querySelectorAll(AUTO_ANIMATE_SELECTORS);
      let cardIndex = 0;
      targets.forEach((el) => {
        if (el.dataset.animBound) return;
        el.dataset.animBound = '1';

        const hasExplicit =
          el.classList.contains('reveal-left') ||
          el.classList.contains('reveal-right') ||
          el.classList.contains('reveal-down') ||
          el.classList.contains('reveal-pop') ||
          el.classList.contains('reveal-scale');

        if (!hasExplicit) {
          if (el.matches(LEFT_SELECTORS)) {
            el.classList.remove('reveal');
            el.classList.add('reveal-left');
          } else if (el.matches(RIGHT_SELECTORS)) {
            el.classList.remove('reveal');
            el.classList.add('reveal-right');
          } else if (el.matches(DROP_TOP_SELECTORS)) {
            el.classList.remove('reveal');
            el.classList.add('reveal-down');
          } else if (el.matches(POP_SELECTORS)) {
            el.classList.remove('reveal');
            el.classList.add('reveal-pop');
          } else if (
            el.classList.contains('model-card') ||
            el.classList.contains('editorial-service-card') ||
            el.classList.contains('why-pillar-card')
          ) {
            el.classList.remove('reveal');
            el.classList.add(cardIndex % 2 === 0 ? 'reveal-card-left' : 'reveal-card-right');
          } else if (!el.classList.contains('reveal')) {
            el.classList.add('anim-item');
          }
        }

        // Crisp staggered wave timing for grids & lists
        if (
          el.classList.contains('model-card') ||
          el.classList.contains('editorial-service-card') ||
          el.classList.contains('why-pillar-card') ||
          el.classList.contains('rate-row-item') ||
          el.classList.contains('profile-service-pill') ||
          el.classList.contains('blush-acc-item') ||
          el.classList.contains('similar-card')
        ) {
          const delay = (cardIndex % 4) * 75;
          el.style.transitionDelay = `${delay}ms`;
          cardIndex++;
        }

        if (revealObserver) {
          revealObserver.observe(el);
        } else {
          el.classList.add('visible');
        }
      });
    }

    // Run after initial page scripts render dynamic grids
    requestAnimationFrame(() => {
      registerAnimations(document);
      setTimeout(() => registerAnimations(document), 120);
    });

    // Automatically animate newly rendered cards when filtering, sorting, or shuffling
    if ('MutationObserver' in window) {
      const mo = new MutationObserver((mutations) => {
        let shouldScan = false;
        for (const m of mutations) {
          if (m.addedNodes.length > 0) {
            shouldScan = true;
            break;
          }
        }
        if (shouldScan) registerAnimations(document);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    if (footerMount) {
      const hasProfileReviews = !!document.getElementById('profile-reviews-root');
      footerMount.innerHTML = `
        ${hasProfileReviews ? '' : '<section class="profile-reviews-section global-reviews-section" id="global-reviews-root"></section>'}
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="/" style="display:inline-block; margin-bottom: 10px;">
                  <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" style="height: 46px; object-fit: contain;" />
                </a>
                <div class="footer-gold-line"></div>
                <p style="font-size: 0.86rem; color: rgba(255,250,245,0.74); line-height: 1.7; max-width: 290px; margin-bottom: 18px;">
                  Providing discreet, high-end companionship across Chennai. Our curated directory connects discerning clients with verified, sophisticated independent models.
                </p>
                <div class="footer-social-row">
                  <a href="https://wa.me/${DATA.brand.phoneRaw}" target="_blank" rel="noopener" class="footer-social-dot" aria-label="WhatsApp">${ICONS.whatsapp}</a>
                  <a href="tel:+${DATA.brand.phoneRaw}" class="footer-social-dot" aria-label="Call">${ICONS.phone}</a>
                  <a href="/location" class="footer-social-dot" aria-label="Chennai Locations">${ICONS.pin}</a>
                </div>
              </div>

              <div class="footer-col">
                <h4>Quick Links</h4>
                <div class="footer-gold-line"></div>
                <ul class="footer-links">
                  <li><a href="/">Home</a></li>
                  <li><a href="/models">Our Profiles</a></li>
                  <li><a href="/services">Services</a></li>
                  <li><a href="/why-us">Why Choose Us</a></li>
                  <li><a href="/blogs">Blogs</a></li>
                  <li><a href="/faq">FAQ</a></li>
                  <li><a href="/about">About</a></li>
                  <li><a href="/contact">Contact</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Locations</h4>
                <div class="footer-gold-line"></div>
                <ul class="footer-links">
                  <li><a href="/location/nungambakkam">Nungambakkam</a></li>
                  <li><a href="/location/t-nagar">T. Nagar</a></li>
                  <li><a href="/location/adyar">Adyar</a></li>
                  <li><a href="/location/guindy">Guindy</a></li>
                  <li><a href="/location/alwarpet">Alwarpet</a></li>
                  <li><a href="/location/anna-nagar">Anna Nagar</a></li>
                  <li><a href="/location/omr-road">OMR &amp; ECR</a></li>
                  <li><a href="/location">All 58 Locations →</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Contact Us</h4>
                <div class="footer-gold-line"></div>
                <ul class="footer-contact-list">
                  <li><a href="https://wa.me/${DATA.brand.phoneRaw}" target="_blank" rel="noopener"><span class="fc-ico">${ICONS.whatsapp}</span> ${DATA.brand.phone}</a></li>
                  <li><a href="mailto:${DATA.brand.email}"><span class="fc-ico">${ICONS.info}</span> ${DATA.brand.email}</a></li>
                  <li><a href="/location"><span class="fc-ico">${ICONS.pin}</span> ${DATA.brand.location}</a></li>
                </ul>
                <div class="footer-discreet-badge">
                  ${ICONS.lock} 100% Discreet Service
                </div>
              </div>
            </div>

            <div class="footer-diamond-divider">
              <span></span>
              <i>◆</i>
              <span></span>
            </div>

            <div class="footer-bottom" style="justify-content:center; border-top:none; padding-top:8px;">
              <span>© 2026 ${DATA.brand.name}. All rights reserved. &nbsp;|&nbsp; 18+ Adults Only</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('profile-reviews-root')) {
      initGlobalReviewsBar();
    }

    initColorWipeAndParallax();
    injectFloatingButtons();
    injectGlobalModals();
  };

  function injectFloatingButtons() {
    if (document.querySelector('.floating-fab-stack')) return;
    const stack = document.createElement('div');
    stack.className = 'floating-fab-stack';
    const waText = encodeURIComponent("Hi BABESINCHENAI, I would like to enquire about tonight's available models.");
    stack.innerHTML = `
      <button type="button" class="fab-btn" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })" aria-label="Scroll to top" title="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
      </button>
      <a href="https://wa.me/${DATA.brand.phoneRaw}?text=${waText}" target="_blank" rel="noopener" class="fab-btn fab-wa" aria-label="Chat on WhatsApp" title="WhatsApp Concierge">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      </a>
    `;
    document.body.appendChild(stack);
  }

  // =========================================================================
  // WHITE-TO-COLOR HORIZONTAL WIPE & SMOOTH SCROLL-LINKED IMAGE PARALLAX
  // (Waits until Splash Screen opens so animations trigger only on scroll!)
  // =========================================================================
  function initColorWipeAndParallax() {
    const wipeTargets = document.querySelectorAll(
      '.split-champagne-section, .companions-slider-section, .blush-marquee-section, .landmark-banner, .prior-date-accordion, .bc-wipe-block'
    );

    let wipeStarted = false;
    function startWipeObserver() {
      if (wipeStarted) return;
      wipeStarted = true;

      if (wipeTargets.length && 'IntersectionObserver' in window) {
        const wipeObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('wipe-active');
              } else {
                entry.target.classList.remove('wipe-active');
              }
            });
          },
          { threshold: 0.28, rootMargin: '0px 0px -85px 0px' }
        );
        wipeTargets.forEach((el) => wipeObserver.observe(el));
      } else {
        wipeTargets.forEach((el) => el.classList.add('wipe-active'));
      }
    }

    const splashEl = document.getElementById('babes-splash');
    if (splashEl && !splashEl.classList.contains('is-opening')) {
      window.addEventListener('babes:splash-opened', startWipeObserver, { once: true });
      // Fallback safety timer in case splash event was already missed
      setTimeout(startWipeObserver, 3500);
    } else {
      startWipeObserver();
    }

    // Smooth GPU Scroll-Linked Image Parallax Glide
    const parallaxImgs = document.querySelectorAll(
      '.split-media-col img, .prior-date-photo img, .triptych-photo img, .landmark-photo img, .about-photo-frame img'
    );
    if (!parallaxImgs.length) return;

    let ticking = false;
    function updateParallax() {
      ticking = false;
      const vh = window.innerHeight || 800;
      parallaxImgs.forEach((img) => {
        const parent = img.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        // Skip parallax until parent section finishes its horizontal entry wipe
        const wipeParent = img.closest('.split-champagne-section, .landmark-banner');
        if (wipeParent && !wipeParent.classList.contains('wipe-active')) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
        const shiftY = Math.max(-22, Math.min(22, progress * 20));
        img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(1.07)`;
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // =========================================================================
  // GLOBAL HORIZONTAL AUTO-SCROLLING REVIEWS (Above Footer on Every Page)
  // =========================================================================
  function initGlobalReviewsBar() {
    const root = document.getElementById('global-reviews-root');
    if (!root) return;

    const globalReviews = [
      {
        name: 'Vikram S.',
        initials: 'VS',
        color: '#650D1B',
        time: '2 weeks ago',
        short: 'From the very first WhatsApp message to meeting in Nungambakkam, everything was effortless, punctual, and 100% genuine...',
        full: 'From the very first WhatsApp message to meeting in Nungambakkam, everything was effortless, punctual, and 100% genuine. Easily the most refined luxury directory in Chennai.'
      },
      {
        name: 'Arjun M.',
        initials: 'AM',
        color: '#B71C36',
        time: '3 weeks ago',
        short: 'Truly refined hospitality from start to finish. Articulate, impeccably dressed, and made our five-star dinner evening in Guindy unforgettable...',
        full: 'Truly refined hospitality from start to finish. Articulate, impeccably dressed, and made our five-star dinner evening in Guindy unforgettable. Concierge confirmation took under 10 minutes.'
      },
      {
        name: 'Karthik R.',
        initials: 'KR',
        color: '#8C5B2B',
        time: '1 month ago',
        short: '100% verified and authentic profiles. My booking around T. Nagar & Alwarpet was smooth, private, and completely stress-free...',
        full: '100% verified and authentic profiles. My booking around T. Nagar & Alwarpet was smooth, private, and completely stress-free. Zero hidden charges and genuine professionalism throughout.'
      },
      {
        name: 'Siddharth N.',
        initials: 'SN',
        color: '#650D1B',
        time: '1 month ago',
        short: 'Visiting Chennai for a conference and booked through BABESINCHENAI for a relaxed evening. Warm conversation, classy presence, and spotless punctuality...',
        full: 'Visiting Chennai for a conference and booked through BABESINCHENAI for a relaxed evening. Warm conversation, classy presence, and spotless punctuality. Highly recommended for travelers.'
      },
      {
        name: 'Rohan D.',
        initials: 'RD',
        color: '#B71C36',
        time: '2 months ago',
        short: 'The level of privacy and personal care here is unmatched in Chennai. Every detail from OMR to ECR resorts is handled with complete discretion...',
        full: 'The level of privacy and personal care here is unmatched in Chennai. Every detail from OMR to ECR resorts is handled with complete discretion and class.'
      }
    ];

    let rafId = null;
    let paused = false;
    let resumeTimeout = null;

    function buildCardHtml(r, idx, cloneSuffix) {
      const id = `grev-text-${idx}-${cloneSuffix}`;
      return `
        <div class="review-slide-slot">
          <article class="review-card-item">
            <div class="rev-card-head">
              <div class="rev-author-wrap">
                <span class="rev-avatar" style="background:${r.color};">${r.initials}</span>
                <div>
                  <strong>${r.name}</strong>
                  <small>${r.time}</small>
                </div>
              </div>
              <span class="rev-verified-g" title="Verified Client Review">★</span>
            </div>
            <div class="rev-stars-row">
              <span class="reviews-stars">★★★★★</span>
              <span class="rev-blue-check" title="Verified">✓</span>
            </div>
            <p class="rev-text" id="${id}">${r.short}</p>
            <button class="rev-read-more" onclick="toggleGlobalReviewFull(${idx}, '${id}', this)">Read more</button>
          </article>
        </div>
      `;
    }

    function renderGlobalReviews() {
      const cardsA = globalReviews.map((r, i) => buildCardHtml(r, i, 'a')).join('');
      const cardsB = globalReviews.map((r, i) => buildCardHtml(r, i, 'b')).join('');

      root.innerHTML = `
        <div class="container">
          <div class="reviews-header">
            <p class="reviews-kicker">But don't just take our word for it,</p>
            <h2 class="editorial-heading reviews-title">WHAT OUR CUSTOMERS SAY</h2>
          </div>

          <div class="reviews-layout-grid">
            <div class="reviews-summary-box">
              <div class="reviews-summary-top">
                <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" class="reviews-thumb" style="background:#080605; object-fit:contain; padding:6px;" />
                <div>
                  <strong>${DATA.brand.name}</strong>
                  <div class="reviews-stars">★★★★★</div>
                  <small>${320 + globalReviews.length} Verified reviews</small>
                </div>
              </div>
              <button class="reviews-write-btn" onclick="openGlobalWriteReviewModal()">Write a review</button>
            </div>

            <div class="reviews-carousel-wrap" id="global-reviews-carousel">
              <button class="rev-nav-arrow prev" onclick="nudgeGlobalReviews(-1)" aria-label="Previous review">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
              </button>

              <div class="reviews-viewport reviews-scroll-viewport" id="global-reviews-viewport">
                <div class="reviews-cards-track reviews-auto-marquee" id="global-reviews-track">
                  ${cardsA}${cardsB}
                </div>
              </div>

              <button class="rev-nav-arrow next" onclick="nudgeGlobalReviews(1)" aria-label="Next review">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>

          <div class="reviews-trust-footer">
            <span class="trust-verified-pill">✓ Verified by ${DATA.brand.name}</span>
          </div>
        </div>
      `;

      startContinuousScroll();
    }

    function startContinuousScroll() {
      cancelAnimationFrame(rafId);
      const viewport = document.getElementById('global-reviews-viewport');
      const track = document.getElementById('global-reviews-track');
      if (!viewport || !track) return;

      const pauseNow = () => {
        paused = true;
        clearTimeout(resumeTimeout);
      };
      const resumeSoon = () => {
        clearTimeout(resumeTimeout);
        resumeTimeout = setTimeout(() => { paused = false; }, 1200);
      };

      viewport.addEventListener('mouseenter', pauseNow);
      viewport.addEventListener('mouseleave', () => { paused = false; });
      viewport.addEventListener('touchstart', pauseNow, { passive: true });
      viewport.addEventListener('touchend', resumeSoon, { passive: true });

      let acc = 0;
      function tick() {
        if (!paused) {
          const half = track.scrollWidth / 2;
          if (half > 0) {
            acc += 0.65;
            if (acc >= 1) {
              const step = Math.floor(acc);
              viewport.scrollLeft += step;
              acc -= step;
            }
            if (viewport.scrollLeft >= half) {
              viewport.scrollLeft -= half;
            }
          }
        }
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    window.nudgeGlobalReviews = function (dir) {
      const viewport = document.getElementById('global-reviews-viewport');
      const track = document.getElementById('global-reviews-track');
      if (!viewport || !track) return;
      paused = true;
      clearTimeout(resumeTimeout);
      const half = track.scrollWidth / 2;
      if (dir < 0 && viewport.scrollLeft < 20 && half > 0) {
        viewport.scrollLeft += half;
      }
      viewport.scrollBy({ left: dir * 310, behavior: 'smooth' });
      resumeTimeout = setTimeout(() => { paused = false; }, 2200);
    };

    window.toggleGlobalReviewFull = function (idx, elId, btn) {
      const p = document.getElementById(elId);
      if (!p || !globalReviews[idx]) return;
      const expanded = btn.dataset.open === '1';
      p.textContent = expanded ? globalReviews[idx].short : globalReviews[idx].full;
      btn.textContent = expanded ? 'Read more' : 'Show less';
      btn.dataset.open = expanded ? '0' : '1';
    };

    window.openGlobalWriteReviewModal = function () {
      const content = document.getElementById('global-modal-content');
      const backdrop = document.getElementById('global-modal-backdrop');
      if (!content || !backdrop) return;
      content.innerHTML = `
        <div style="padding: 30px;">
          <h2 class="editorial-heading" style="font-size: 1.7rem; margin-bottom: 6px;">Write a Verified Review</h2>
          <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 18px;">Your review is published anonymously with initials only.</p>
          <form id="submit-global-review-form">
            <div class="form-group">
              <input type="text" id="grev-input-name" class="dark-input" style="padding-left:14px;" placeholder="Your Name or Initials *" required />
            </div>
            <div class="form-group">
              <textarea id="grev-input-text" class="dark-textarea" style="padding-left:14px;" placeholder="Share your experience with BABESINCHENAI..." required></textarea>
            </div>
            <button type="submit" class="btn-noir" style="width:100%;">Submit Verified Review →</button>
          </form>
        </div>
      `;
      document.getElementById('submit-global-review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('grev-input-name').value.trim();
        const text = document.getElementById('grev-input-text').value.trim();
        const initials = name.slice(0, 2).toUpperCase();
        globalReviews.unshift({
          name,
          initials,
          color: '#650D1B',
          time: 'Just now',
          short: text.length > 135 ? text.slice(0, 132) + '...' : text,
          full: text
        });
        closeGlobalModal();
        renderGlobalReviews();
        showToast('Thank you! Your review has been added.');
      });
      backdrop.classList.add('open');
    };

    renderGlobalReviews();
  }

  function injectGlobalModals() {
    if (document.getElementById('babes-modal-root')) return;
    const root = document.createElement('div');
    root.id = 'babes-modal-root';
    root.innerHTML = `
      <div class="modal-backdrop" id="global-modal-backdrop" onclick="if(event.target===this) closeGlobalModal()">
        <div class="modal-dialog" id="global-modal-dialog">
          <button class="modal-close-btn" onclick="closeGlobalModal()" aria-label="Close modal">${ICONS.close}</button>
          <div id="global-modal-content"></div>
        </div>
      </div>
    `;
    document.body.appendChild(root);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeGlobalModal();
    });
  }

  window.closeGlobalModal = function () {
    document.getElementById('global-modal-backdrop')?.classList.remove('open');
  };

  window.openProfileModal = function (modelId, ev) {
    const url = `/profile/${encodeURIComponent(modelId)}`;
    const x = ev?.clientX ?? window.innerWidth / 2;
    const y = ev?.clientY ?? window.innerHeight / 2;
    triggerLoveBlastAndNavigate(x, y, url);
  };

  // =========================================================================
  // LUXURY LOVE SYMBOL BLAST + PAGE REVEAL TRANSITION
  // =========================================================================
  const HEART_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

  function spawnLoveBlast(x, y) {
    const layer = document.createElement('div');
    layer.className = 'love-blast-layer';
    document.body.appendChild(layer);

    // Center blooming heart
    const center = document.createElement('div');
    center.className = 'love-blast-center';
    center.style.left = `${x}px`;
    center.style.top = `${y}px`;
    center.innerHTML = HEART_SVG;
    layer.appendChild(center);

    // Expanding shockwave ring
    const ring = document.createElement('div');
    ring.className = 'love-blast-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    layer.appendChild(ring);

    // 16 radial luxury rose & champagne hearts
    const colors = ['#e11d48', '#f43f5e', '#d6b39d', '#fb7185', '#c9a76a', '#fda4af'];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'love-blast-particle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
      const dist = 62 + Math.random() * 88;
      const size = 12 + Math.random() * 14;
      const rot = Math.round((Math.random() - 0.5) * 70);
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.color = colors[i % colors.length];
      p.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      p.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist)}px`);
      p.style.setProperty('--rot', `${rot}deg`);
      p.innerHTML = HEART_SVG;
      layer.appendChild(p);
    }

    setTimeout(() => layer.remove(), 700);
  }

  let isNavigating = false;
  window.triggerLoveBlastAndNavigate = function (x, y, url) {
    if (isNavigating) return;
    isNavigating = true;
    spawnLoveBlast(x, y);

    let curtain = document.getElementById('page-transition-curtain');
    if (!curtain) {
      curtain = document.createElement('div');
      curtain.id = 'page-transition-curtain';
      curtain.className = 'page-transition-curtain';
      document.body.appendChild(curtain);
    }

    setTimeout(() => {
      curtain.classList.add('active');
    }, 240);

    setTimeout(() => {
      window.location.href = url;
    }, 460);
  };

  // =========================================================================
  // VERTICAL HALF-SPLIT PHOTO REVEAL TRANSITION (Profile Card -> Profile Page)
  // =========================================================================
  window.triggerPhotoSplitNavigate = function (cardEl, url, imgSrc, modelName = '') {
    if (isNavigating) return;
    isNavigating = true;

    const existing = document.getElementById('babes-photo-split-overlay');
    if (existing) existing.remove();

    const mediaEl = cardEl?.querySelector('.model-card-media') || cardEl;
    const rect = mediaEl
      ? mediaEl.getBoundingClientRect()
      : { left: window.innerWidth * 0.25, top: window.innerHeight * 0.15, width: window.innerWidth * 0.5, height: window.innerHeight * 0.7 };

    const overlay = document.createElement('div');
    overlay.id = 'babes-photo-split-overlay';
    overlay.className = 'photo-split-overlay';
    overlay.innerHTML = `
      <div class="photo-split-reveal-bg">
        ${modelName ? `<span class="photo-split-reveal-name">${modelName}</span>` : ''}
      </div>
      <div class="photo-split-stage" style="left:${rect.left}px; top:${rect.top}px; width:${rect.width}px; height:${rect.height}px;">
        <div class="photo-split-half photo-split-left">
          <img src="${imgSrc}" alt="${modelName}" />
        </div>
        <div class="photo-split-half photo-split-right">
          <img src="${imgSrc}" alt="${modelName}" />
        </div>
        <div class="photo-split-seam"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.documentElement.style.overflow = 'hidden';

    const stage = overlay.querySelector('.photo-split-stage');

    // Step 1: Smoothly expand photo from card bounds to full viewport
    requestAnimationFrame(() => {
      overlay.classList.add('is-active');
      stage.style.left = '0px';
      stage.style.top = '0px';
      stage.style.width = '100vw';
      stage.style.height = '100vh';
      stage.classList.add('is-expanded');
    });

    // Step 2: Split photo cleanly down the vertical center into Left & Right halves
    setTimeout(() => {
      overlay.classList.add('is-splitting');
    }, 300);

    // Step 3: Navigate immediately as the two halves part to reveal the profile page
    setTimeout(() => {
      window.location.href = url;
    }, 820);
  };

  // Attach global click interceptor for all internal page & profile links
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href.startsWith('javascript:') ||
      link.target === '_blank'
    ) {
      return;
    }

    // If clicking a profile card link ("View Profile" or Name), run the Vertical Half-Split Photo animation!
    const splitCard = link.closest('.model-card[data-profile-img], .similar-card');
    if (splitCard || link.hasAttribute('data-photo-split')) {
      e.preventDefault();
      const imgEl = splitCard?.querySelector('img');
      const imgSrc = splitCard?.dataset.profileImg || imgEl?.getAttribute('src') || '';
      const name = splitCard?.dataset.profileName || '';
      if (imgSrc) {
        triggerPhotoSplitNavigate(splitCard, href, imgSrc, name);
        return;
      }
    }

    e.preventDefault();
    triggerLoveBlastAndNavigate(e.clientX, e.clientY, href);
  });

  // Reset transition state if returning via browser Back button (bfcache)
  window.addEventListener('pageshow', () => {
    isNavigating = false;
    document.documentElement.style.overflow = '';
    document.getElementById('page-transition-curtain')?.classList.remove('active');
    document.getElementById('babes-photo-split-overlay')?.remove();
  });

  window.openBookingModal = function (modelName = '') {
    const content = document.getElementById('global-modal-content');
    const backdrop = document.getElementById('global-modal-backdrop');
    content.innerHTML = `
      <div style="padding: 30px;">
        <div class="ornament-row" style="justify-content:flex-start;">
          ${ICONS.lotus}
          <span style="font-size:0.78rem; letter-spacing:0.2em; color:var(--gold-light); text-transform:uppercase;">Discreet Concierge</span>
        </div>
        <h2 class="font-display gold-text" style="font-size:1.85rem; margin-bottom:6px;">
          ${modelName ? `Book ${modelName}` : 'Book an Appointment'}
        </h2>
        <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:20px;">
          100% confidential booking request. Our Chennai concierge responds within minutes.
        </p>
        <form id="modal-booking-form">
          <div class="form-grid-2">
            <input type="text" class="dark-input" style="padding-left:14px;" placeholder="Your Name *" required />
            <input type="tel" class="dark-input" style="padding-left:14px;" placeholder="WhatsApp / Mobile *" required />
          </div>
          <div class="form-grid-2">
            <select class="dark-select" style="padding-left:14px;">
              <option value="">Preferred Location (Chennai)</option>
              <option>T. Nagar</option>
              <option>Nungambakkam</option>
              <option>Adyar</option>
              <option>Anna Nagar</option>
              <option>OMR / Velachery</option>
            </select>
            <input type="text" class="dark-input" style="padding-left:14px;" value="${modelName}" placeholder="Preferred Model (Optional)" />
          </div>
          <div class="form-group">
            <textarea class="dark-textarea" style="padding-left:14px; min-height:90px;" placeholder="Preferred time & any special requests..."></textarea>
          </div>
          <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="submit" class="btn-gold" style="flex:1;">Confirm Request →</button>
            <a href="https://wa.me/${DATA.brand.phoneRaw}?text=${encodeURIComponent(modelName ? `Hi, I would like to enquire about ${modelName}` : 'Hi, I would like to make a booking enquiry')}" target="_blank" rel="noopener" class="btn-outline-gold">
              ${ICONS.whatsapp} Direct WhatsApp
            </a>
          </div>
        </form>
      </div>
    `;
    document.getElementById('modal-booking-form').addEventListener('submit', (e) => {
      e.preventDefault();
      closeGlobalModal();
      showToast('Booking enquiry sent! Our concierge will contact you shortly.');
    });
    backdrop.classList.add('open');
  };

  window.openPolicyModal = function (title) {
    const content = document.getElementById('global-modal-content');
    const backdrop = document.getElementById('global-modal-backdrop');
    content.innerHTML = `
      <div style="padding: 30px;">
        <h2 class="font-display gold-text" style="font-size:1.7rem; margin-bottom:12px;">${title}</h2>
        <p style="font-size:0.92rem; color:var(--text-secondary); line-height:1.75; margin-bottom:14px;">
          ${DATA.brand.name} is an adults-only (18+) curated directory showcasing verified independent models in Chennai.
          We value user discretion and maintain strict privacy standards for all enquiries and browsing activity.
        </p>
        <p style="font-size:0.92rem; color:var(--text-secondary); line-height:1.75;">
          By accessing this website, you confirm that you are at least 18 years of age and agree to abide by our terms of respectful and lawful use.
        </p>
        <button class="btn-gold" style="margin-top:22px;" onclick="closeGlobalModal()">Understood</button>
      </div>
    `;
    backdrop.classList.add('open');
  };
})();
