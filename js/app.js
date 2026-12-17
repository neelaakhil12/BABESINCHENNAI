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

  // Render Model Card
  window.renderModelCard = function (model, options = {}) {
    const favs = getFavorites();
    const isFav = favs.includes(model.id);
    const showAge = options.showAge || false;
    const mode = options.mode || 'directory'; // 'directory' | 'gallery' | 'mobile-models'
    const badgeLabel = options.useMobileBadge ? model.mobileBadge : model.badge;
    const badgeIcon = badgeLabel === 'Verified' ? ICONS.check : ICONS.star;

    let metaHtml = '';
    let ctaText = 'View Profile →';
    let onClickFn = `openProfileModal('${model.id}')`;

    if (mode === 'gallery') {
      metaHtml = `<span class="meta-photos">${ICONS.gallery} ${model.photoCount} Photos</span>`;
      ctaText = 'View Portfolio →';
      onClickFn = `openProfileModal('${model.id}', true)`;
    } else if (mode === 'mobile-models') {
      metaHtml = `
        <span class="meta-loc">${ICONS.pin} ${model.location}</span>
        <span class="meta-photos">${ICONS.gallery} ${model.photoCount} Photos</span>
      `;
    } else {
      metaHtml = `
        <span class="meta-loc">${ICONS.pin} ${model.location}</span>
        <span class="meta-status"><span class="status-dot"></span> Available</span>
      `;
    }

    return `
      <article class="model-card">
        <div class="model-card-media">
          <img src="${model.image}" alt="${model.name} — ${model.location}" loading="lazy" />
          <div class="model-card-gradient"></div>
          ${mode !== 'gallery' ? `<span class="card-badge">${badgeIcon} ${badgeLabel}</span>` : ''}
          <button class="card-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${model.id}" aria-label="Favorite ${model.name}" onclick="event.stopPropagation(); toggleFavorite('${model.id}', this)">
            ${ICONS.heart}
          </button>
        </div>
        <div class="model-card-overlay-body">
          <h3 class="model-card-name">${model.name}${showAge ? ` <span>(${model.age})</span>` : ''}</h3>
          <p class="model-card-bio">${model.bio}</p>
          <div class="model-card-meta">${metaHtml}</div>
          <button class="btn-gold" onclick="${onClickFn}">${ctaText}</button>
        </div>
      </article>
    `;
  };

  // Mount Shared Header, Drawer, Mobile Bottom Nav & Footer
  window.initLayout = function (activePage) {
    const headerMount = document.getElementById('site-header-mount');
    const footerMount = document.getElementById('site-footer-mount');

    const navLinks = [
      { id: 'home', label: 'Home', href: 'index.html', icon: ICONS.home },
      { id: 'about', label: 'About Us', href: 'about.html', icon: ICONS.info },
      { id: 'gallery', label: 'Gallery', href: 'gallery.html', icon: ICONS.gallery },
      { id: 'contact', label: 'Contact Us', href: 'contact.html', icon: ICONS.phone }
    ];

    if (headerMount) {
      headerMount.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <button class="mobile-icon-btn" id="open-drawer-btn" aria-label="Open menu">
              ${ICONS.menu}
            </button>

            <a href="index.html" class="brand-logo-link" aria-label="${DATA.brand.name} Home">
              <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" class="brand-logo-img" />
            </a>

            <nav class="desktop-nav" aria-label="Primary Navigation">
              ${navLinks
                .map(
                  (link) =>
                    `<a href="${link.href}" class="${activePage === link.id ? 'active' : ''}">${link.label}</a>`
                )
                .join('')}
            </nav>

            <div class="header-actions">
              <button class="btn-gold header-desktop-cta" onclick="openBookingModal()">
                ${ICONS.whatsapp} Book Now
              </button>
              <a href="https://wa.me/${DATA.brand.phoneRaw}" target="_blank" rel="noopener" class="mobile-icon-btn" aria-label="WhatsApp">
                ${ICONS.whatsapp}
              </a>
            </div>
          </div>
        </header>

        <div class="mobile-drawer-overlay" id="drawer-overlay"></div>
        <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
          <div class="drawer-header">
            <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" style="height: 36px; mix-blend-mode: lighten;" />
            <button class="mobile-icon-btn" style="display:flex;" id="close-drawer-btn" aria-label="Close menu">${ICONS.close}</button>
          </div>
          <nav class="drawer-nav">
            <a href="index.html" class="${activePage === 'home' ? 'active' : ''}">${ICONS.home} Home</a>
            <a href="models.html" class="${activePage === 'models' ? 'active' : ''}">${ICONS.grid} All Models</a>
            <a href="gallery.html" class="${activePage === 'gallery' ? 'active' : ''}">${ICONS.gallery} Our Gallery</a>
            <a href="exclusive.html" class="${activePage === 'exclusive' ? 'active' : ''}">${ICONS.crown} Exclusive</a>
            <a href="about.html" class="${activePage === 'about' ? 'active' : ''}">${ICONS.info} About Us</a>
            <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}">${ICONS.phone} Contact Us</a>
          </nav>
          <button class="btn-gold" style="width:100%; margin-top: 16px;" onclick="closeDrawer(); openBookingModal()">
            ${ICONS.whatsapp} Book Now
          </button>
        </aside>

        <nav class="mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
          <a href="index.html" class="mobile-nav-item ${activePage === 'home' ? 'active' : ''}">
            ${ICONS.home}
            <span>Home</span>
          </a>
          <a href="models.html" class="mobile-nav-item ${activePage === 'models' ? 'active' : ''}">
            ${ICONS.grid}
            <span>Models</span>
          </a>
          <a href="gallery.html" class="mobile-nav-item ${activePage === 'gallery' ? 'active' : ''}">
            ${ICONS.gallery}
            <span>Gallery</span>
          </a>
          <a href="exclusive.html" class="mobile-nav-item ${activePage === 'exclusive' ? 'active' : ''}">
            ${ICONS.crown}
            <span>Exclusive</span>
          </a>
          <a href="contact.html" class="mobile-nav-item ${activePage === 'contact' || activePage === 'about' ? 'active' : ''}">
            ${ICONS.phone}
            <span>Contact</span>
          </a>
        </nav>
      `;

      const drawer = document.getElementById('mobile-drawer');
      const overlay = document.getElementById('drawer-overlay');
      const openBtn = document.getElementById('open-drawer-btn');
      const closeBtn = document.getElementById('close-drawer-btn');

      window.closeDrawer = function () {
        drawer.classList.remove('open');
        overlay.classList.remove('open');
      };

      openBtn?.addEventListener('click', () => {
        drawer.classList.add('open');
        overlay.classList.add('open');
      });
      closeBtn?.addEventListener('click', window.closeDrawer);
      overlay?.addEventListener('click', window.closeDrawer);
    }

    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <a href="index.html" style="display:inline-block; margin-bottom: 12px;">
                  <img src="${DATA.brand.logo}" alt="${DATA.brand.name}" style="height: 48px; mix-blend-mode: lighten;" />
                </a>
                <p style="font-size: 0.88rem; color: var(--text-secondary); max-width: 280px;">
                  ${DATA.brand.tagline}
                </p>
              </div>

              <div class="footer-col">
                <h4>Quick Links</h4>
                <ul class="footer-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="about.html">About Us</a></li>
                  <li><a href="models.html">All Models</a></li>
                  <li><a href="gallery.html">Gallery</a></li>
                  <li><a href="exclusive.html">Exclusive</a></li>
                  <li><a href="contact.html">Contact Us</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4>Contact Us</h4>
                <p style="display:flex; align-items:center; gap:8px; color:var(--text-primary); font-size:0.92rem; margin-bottom: 14px;">
                  <span style="color:var(--gold-mid);">${ICONS.whatsapp}</span> ${DATA.brand.phone}
                </p>
                <button class="btn-gold" onclick="openBookingModal()">Book Now</button>
              </div>

              <div class="footer-col">
                <h4>Policies</h4>
                <ul class="footer-links">
                  <li><a href="javascript:void(0)" onclick="openPolicyModal('Privacy Policy')">Privacy Policy</a></li>
                  <li><a href="javascript:void(0)" onclick="openPolicyModal('Terms & Conditions')">Terms &amp; Conditions</a></li>
                  <li><a href="javascript:void(0)" onclick="openPolicyModal('Disclaimer')">Disclaimer</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© 2025 ${DATA.brand.name}. All Rights Reserved.</span>
              <span>18+ Only &nbsp;|&nbsp; For Adults Only</span>
            </div>
          </div>
        </footer>
      `;
    }

    injectGlobalModals();
  };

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

  window.openProfileModal = function (modelId, isPortfolio = false) {
    const model = DATA.models.find((m) => m.id === modelId);
    if (!model) return;
    const content = document.getElementById('global-modal-content');
    const backdrop = document.getElementById('global-modal-backdrop');

    content.innerHTML = `
      <div class="profile-modal-grid">
        <div class="profile-modal-img-wrap">
          <img src="${model.image}" alt="${model.name}" class="profile-modal-img" />
        </div>
        <div class="profile-modal-body">
          <div>
            <span class="card-badge" style="position:static; margin-bottom:10px;">${ICONS.check} Verified Profile</span>
            <h2 class="font-display gold-text" style="font-size: 1.9rem;">${model.name}, ${model.age}</h2>
            <p style="font-size:0.86rem; color: var(--text-secondary); display:flex; align-items:center; gap:6px; margin-top:4px;">
              ${ICONS.pin} ${model.area} &nbsp;•&nbsp; <span style="color:var(--green-available);">● Available Now</span>
            </p>
          </div>
          <p style="font-size: 0.92rem; color: #e6ddd0; line-height: 1.65;">${model.bio}</p>
          <div class="profile-specs">
            <div class="spec-box"><small>Category</small><strong>${model.category}</strong></div>
            <div class="spec-box"><small>Height</small><strong>${model.height}</strong></div>
            <div class="spec-box"><small>Languages</small><strong>${model.languages}</strong></div>
            <div class="spec-box"><small>Portfolio</small><strong>${model.photoCount} HD Photos</strong></div>
          </div>
          ${
            isPortfolio
              ? `<div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:8px;">
                  <img src="assets/images/model-pooja.jpg" alt="Gallery 1" style="border-radius:8px; height:76px; width:100%; object-fit:cover; border:1px solid var(--border-gold);" />
                  <img src="assets/images/model-anika.jpg" alt="Gallery 2" style="border-radius:8px; height:76px; width:100%; object-fit:cover; border:1px solid var(--border-gold);" />
                  <img src="assets/images/model-meera.jpg" alt="Gallery 3" style="border-radius:8px; height:76px; width:100%; object-fit:cover; border:1px solid var(--border-gold);" />
                 </div>`
              : ''
          }
          <div style="display:flex; gap:10px; margin-top:auto; padding-top:8px;">
            <button class="btn-gold" style="flex:1;" onclick="openBookingModal('${model.name}')">${ICONS.whatsapp} Book ${model.name}</button>
            <a href="tel:${DATA.brand.phoneRaw}" class="btn-outline-gold">${ICONS.phone} Call</a>
          </div>
        </div>
      </div>
    `;
    backdrop.classList.add('open');
  };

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
