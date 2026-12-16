/* ==========================================================================
   NÉON MEDIA — Print library / showroom
   يقرأ منتجات المطبعة من NeonStore (قابلة للتعديل من لوحة التحكم)
   ويعرضها كمعرض مصوّر عائم مع تفاصيل عند النقر. أي نص عربي جديد يُترجم تلقائيًا.
   ========================================================================== */
(function () {
  'use strict';

  var store = window.NeonStore;
  if (!store) return;

  var qs = function (selector) { return document.querySelector(selector); };
  var qsa = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  var CHECK = '<path d="m5 13 4 4L19 7"/>';
  var ICONS = {
    print: '<path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/><path d="M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 6h10"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    menu: '<path d="M6 3v18M18 3v18M3 8h18M3 16h18M9 3v18"/>',
    invoice: '<path d="M14 2H6a2 2 0 0 0-2 2v16l3-2 3 2 3-2 3 2 3-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    palette: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18c1.7 0 2.1-1.4 1.2-2.4-.8-1.1-.3-2.7 1.2-2.7H17a4 4 0 0 0 4-3.9C21 7 17 3 12 3Z"/>',
    barcode: '<path d="M4 5v14M7 5v14M11 5v14M13 5v14M17 5v14M20 5v14"/>'
  };

  function icon(name) {
    var body = ICONS[name] || ICONS.print;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  /* ---------- صور Products (SVG متجهية، بدون ملفات خارجية) ---------- */

  var ART = {
    'print-banner': '<rect x="34" y="38" width="332" height="148" rx="12" fill="url(#GRAD)"/><path d="M60 70h280M60 96h210M60 122h250" stroke="#fff" stroke-opacity=".62" stroke-width="9" stroke-linecap="round"/><circle cx="318" cy="70" r="17" fill="#fff" fill-opacity=".72"/><path d="M82 186v32M318 186v32" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>',
    'print-flex': '<path d="M28 62c60-26 110 26 172 0s112-26 172 0v104c-60-26-110 26-172 0S88 140 28 166Z" fill="url(#GRAD)"/><path d="M28 62c60-26 110 26 172 0s112-26 172 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4"/><path d="M78 114h244" stroke="#fff" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/>',
    'print-vinyl': '<path d="M200 42c48 0 86 38 86 86s-38 86-86 86c-10 0-20-2-29-5l29-29a56 56 0 0 0 29-52c0-24-14-45-35-55Z" fill="url(#GRAD)"/><path d="M171 47C126 58 94 98 94 146c0 30 13 57 35 76l29-29a56 56 0 0 1-26-47c0-31 20-57 48-66Z" fill="#e2f7ff" fill-opacity=".9"/><circle cx="200" cy="128" r="30" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>',
    'print-cards': '<rect x="92" y="58" width="190" height="120" rx="14" fill="#dff7ff" transform="rotate(-8 187 118)"/><rect x="118" y="72" width="190" height="120" rx="14" fill="url(#GRAD)" transform="rotate(6 213 132)"/><circle cx="170" cy="115" r="19" fill="#fff" fill-opacity=".85"/><path d="M204 108h82M204 124h62M144 158h140" stroke="#fff" stroke-opacity=".65" stroke-width="6" stroke-linecap="round"/>',
    'print-poster': '<rect x="92" y="24" width="216" height="202" rx="8" fill="#071422" stroke="#22d3ee" stroke-opacity=".5" stroke-width="3"/><rect x="108" y="40" width="184" height="170" rx="4" fill="url(#GRAD)"/><circle cx="200" cy="102" r="38" fill="#fff" fill-opacity=".22"/><path d="M132 168h136M132 184h92" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>',
    'print-menu': '<path d="M92 34h216v182H92z" fill="url(#GRAD)"/><path d="M200 34v182" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><path d="M118 66h60M118 88h60M118 110h44M232 66h50M232 88h50M232 110h38" stroke="#fff" stroke-opacity=".7" stroke-width="6" stroke-linecap="round"/><path d="M118 152h164M118 174h120" stroke="#fff" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>',
    'print-packaging': '<path d="M70 92 200 48l130 44-130 46Z" fill="#7dd3fc"/><path d="M70 92v96l130 46v-96Z" fill="url(#GRAD)"/><path d="M330 92v96l-130 46v-96Z" fill="#0ea5a4" fill-opacity=".75"/><path d="M200 138v96" stroke="#fff" stroke-opacity=".5" stroke-width="5"/><circle cx="200" cy="116" r="18" fill="#fff" fill-opacity=".8"/>',
    'print-car': '<path d="M52 148c8-6 18-10 30-12l22-30c6-8 14-12 24-12h104c10 0 18 4 24 12l22 30c14 2 24 6 30 12 6 6 8 14 8 24v8H44v-8c0-10 2-18 8-24Z" fill="url(#GRAD)"/><path d="M116 108h94l16 28H102Z" fill="#e0f7ff" fill-opacity=".82"/><circle cx="120" cy="178" r="22" fill="#0b1220" stroke="#94a3b8" stroke-width="7"/><circle cx="280" cy="178" r="22" fill="#0b1220" stroke="#94a3b8" stroke-width="7"/><path d="M150 150h100" stroke="#fff" stroke-opacity=".6" stroke-width="7" stroke-linecap="round"/>',
    'print-gifts': '<rect x="64" y="72" width="104" height="118" rx="16" fill="url(#GRAD)"/><path d="M64 104h104" stroke="#fff" stroke-opacity=".5" stroke-width="5"/><rect x="196" y="56" width="52" height="134" rx="12" fill="#dff7ff"/><path d="M208 84h28M208 104h28" stroke="#0e7490" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/><path d="M278 74h58a14 14 0 0 1 14 14v78a14 14 0 0 1-14 14h-58Z" fill="#fff" fill-opacity=".85"/><path d="M292 74v-14c0-6 6-10 12-10h20" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>',
    'print-calendar': '<rect x="86" y="30" width="228" height="190" rx="14" fill="#e8fbff"/><rect x="86" y="30" width="228" height="44" rx="14" fill="url(#GRAD)"/><circle cx="124" cy="92" r="10" fill="#22d3ee"/><circle cx="168" cy="92" r="10" fill="#22d3ee" fill-opacity=".6"/><circle cx="212" cy="92" r="10" fill="#22d3ee" fill-opacity=".35"/><path d="M110 132h32M170 132h32M230 132h32M110 164h32M170 164h32M230 164h32" stroke="#0e7490" stroke-opacity=".5" stroke-width="9" stroke-linecap="round"/>'
  };

  var FALLBACK_ART = '<rect x="70" y="52" width="260" height="146" rx="18" fill="url(#GRAD)"/><path d="M110 100h180M110 130h140" stroke="#fff" stroke-opacity=".65" stroke-width="9" stroke-linecap="round"/><circle cx="285" cy="160" r="18" fill="#fff" fill-opacity=".7"/>';

  function visual(product, tag) {
    var safeId = String(product.id || 'print').replace(/[^a-z0-9_-]/gi, '');
    var gradientId = 'pgrad-' + safeId + '-' + String(tag || 'a').replace(/[^a-z0-9_-]/gi, '');
    var body = ART[product.id] || FALLBACK_ART;
    return '' +
      '<svg viewBox="0 0 400 250" role="img" aria-label="' + escapeHTML(product.title || '') + '">' +
        '<defs><linearGradient id="' + gradientId + '" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="#22d3ee"/><stop offset="55%" stop-color="#6366f1"/><stop offset="100%" stop-color="#d946ef"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="250" fill="#050d18"/>' +
        '<circle cx="60" cy="40" r="70" fill="#22d3ee" fill-opacity=".08"/>' +
        '<circle cx="350" cy="220" r="90" fill="#d946ef" fill-opacity=".08"/>' +
        body.replace(/url\(#GRAD\)/g, 'url(#' + gradientId + ')') +
      '</svg>';
  }

  function isEnglish() {
    return !!(window.NeonI18n && window.NeonI18n.getLang() === 'en');
  }

  var allLabel = function () { return isEnglish() ? 'All products' : 'كل المنتجات'; };
  var orderLabel = function () { return isEnglish() ? 'Order now' : 'اطلب الآن'; };
  var detailLabel = function () { return isEnglish() ? 'View details' : 'عرض التفاصيل'; };
  var emptyLabel = function () { return isEnglish() ? 'No printing products in this category yet.' : 'لا توجد منتجات طباعة في هذا التصنيف حاليًا.'; };
  var message = function (title) {
    return isEnglish()
      ? 'Hello Neon Media, I would like to request a quote for: ' + title
      : 'مرحبًا نِيون ميديا، أريد طلب عرض سعر لـ: ' + title;
  };

  var state = { filter: 'all' };

  function activeProducts() {
    var data = store.get() || {};
    return (Array.isArray(data.printServices) ? data.printServices : []).filter(function (item) {
      return item && item.active !== false;
    });
  }

  function card(product, index) {
    var features = Array.isArray(product.features) ? product.features.slice(0, 4) : [];
    var title = String(product.title || '');
    var id = String(product.id || '');
    var badge = product.badge
      ? '<span class="service-badge">' + escapeHTML(product.badge) + '</span>'
      : '';
    var price = store.formatPrice(product.price);
    return '' +
      '<article class="card-neon spotlight service-card print-card' + (product.featured ? ' service-card--featured' : '') + '" data-reveal data-print-card="' + escapeHTML(id) + '">' +
        '<div class="print-card__media" data-print-open="' + escapeHTML(id) + '" role="button" tabindex="0" aria-label="' + escapeHTML(title) + '">' +
          visual(product, 'card-' + index) +
          '<span class="print-card__view">' + escapeHTML(detailLabel()) + '</span>' +
        '</div>' +
        '<div class="service-card__head">' +
          '<span class="service-icon">' + icon(product.icon) + '</span>' + badge +
        '</div>' +
        '<h3>' + escapeHTML(title) + '</h3>' +
        '<p class="service-card__short">' + escapeHTML(product.short || '') + '</p>' +
        (features.length ? '<ul class="service-features">' + features.map(function (feature) {
          return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CHECK + '</svg><span>' + escapeHTML(feature) + '</span></li>';
        }).join('') + '</ul>' : '') +
        '<div class="service-card__footer">' +
          '<div class="service-price">' +
            '<small>' + escapeHTML(product.priceNote || 'يبدأ من') + '</small>' +
            '<strong>' + escapeHTML(price) + (product.unit ? ' <em>' + escapeHTML(product.unit) + '</em>' : '') + '</strong>' +
          '</div>' +
          '<div class="service-actions">' +
            (product.duration ? '<span class="service-duration">' + escapeHTML(product.duration) + '</span>' : '') +
            '<a class="service-order-btn" data-i18n-ui data-print-order="' + escapeHTML(id) + '"' +
            ' href="' + escapeHTML(store.whatsappLink(message(title))) + '"' +
            ' target="_blank" rel="noopener noreferrer" aria-label="' + escapeHTML(title) + '">' + escapeHTML(orderLabel()) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderHero(products) {
    var host = qs('#printHeroGallery');
    if (!host || !products.length) return;
    host.innerHTML = products.slice(0, 5).map(function (product, index) {
      return '<div class="print-hero-tile" style="--i:' + index + '">' +
        visual(product, 'hero-' + index) +
        '<span>' + escapeHTML(product.title || '') + '</span>' +
      '</div>';
    }).join('');
  }

  function bindTilt() {
    if (window.matchMedia && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches)) return;
    qsa('[data-print-card]').forEach(function (el) {
      el.addEventListener('mousemove', function (event) {
        var rect = el.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - .5;
        var y = (event.clientY - rect.top) / rect.height - .5;
        el.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
      });
      el.addEventListener('mouseleave', function () {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  function bindParallax() {
    var hero = qs('.print-hero');
    var gallery = qs('#printHeroGallery');
    if (!hero || !gallery || (window.matchMedia && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches))) return;
    hero.addEventListener('pointermove', function (event) {
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - .5;
      var y = (event.clientY - rect.top) / rect.height - .5;
      gallery.style.setProperty('--px', (x * 12).toFixed(1) + 'px');
      gallery.style.setProperty('--py', (y * 12).toFixed(1) + 'px');
    });
    hero.addEventListener('pointerleave', function () {
      gallery.style.setProperty('--px', '0px');
      gallery.style.setProperty('--py', '0px');
    });
  }

  function closeModal() {
    var modal = qs('.print-modal');
    if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
  }

  function openModal(product) {
    closeModal();
    var features = Array.isArray(product.features) ? product.features : [];
    var price = store.formatPrice(product.price);
    var wrap = document.createElement('div');
    wrap.className = 'print-modal';
    wrap.setAttribute('data-print-modal', '');
    wrap.innerHTML = '' +
      '<div class="print-modal__card" role="dialog" aria-modal="true" aria-label="' + escapeHTML(product.title || '') + '">' +
        '<div class="print-modal__top">' +
          '<span class="eyebrow"><span class="pulse-dot"></span> <span>تفاصيل المنتج</span></span>' +
          '<button type="button" class="print-modal__close" data-print-close aria-label="إغلاق">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="print-modal__visual">' + visual(product, 'modal') + '</div>' +
        '<h3>' + escapeHTML(product.title || '') + '</h3>' +
        '<p class="print-modal__desc">' + escapeHTML(product.description || product.short || '') + '</p>' +
        (features.length ? '<ul class="print-modal__features">' + features.map(function (feature) {
          return '<li>' + escapeHTML(feature) + '</li>';
        }).join('') + '</ul>' : '') +
        '<div class="print-modal__foot">' +
          '<div class="print-modal__price">' +
            '<small>' + escapeHTML(product.priceNote || 'يبدأ من') + '</small>' +
            '<strong>' + escapeHTML(price) + (product.unit ? ' <em>' + escapeHTML(product.unit) + '</em>' : '') + '</strong>' +
          '</div>' +
          '<div class="service-actions">' +
            (product.duration ? '<span class="service-duration">' + escapeHTML(product.duration) + '</span>' : '') +
            '<a class="service-order-btn" href="' + escapeHTML(store.whatsappLink(message(String(product.title || '')))) + '"' +
            ' target="_blank" rel="noopener noreferrer">' + escapeHTML(orderLabel()) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
  }

  function render() {
    var grid = qs('#printGrid');
    var filters = qs('#printFilters');
    if (!grid) return;

    var products = activeProducts();
    renderHero(products);

    var categories = [];
    products.forEach(function (product) {
      var category = String(product.category || '').trim();
      if (category && categories.indexOf(category) === -1) categories.push(category);
    });
    if (state.filter !== 'all' && categories.indexOf(state.filter) === -1) state.filter = 'all';

    if (filters) {
      filters.innerHTML = ['all'].concat(categories).map(function (category) {
        var label = category === 'all' ? allLabel() : category;
        var active = state.filter === category ? ' is-active' : '';
        return '<button type="button" class="filter-btn' + active + '" data-print-filter="' + escapeHTML(category) + '"' +
          (category === 'all' ? ' data-i18n-ui' : '') + ' role="tab" aria-selected="' + (active ? 'true' : 'false') + '">' +
          escapeHTML(label) + '</button>';
      }).join('');
    }

    var list = state.filter === 'all' ? products : products.filter(function (product) {
      return String(product.category || '') === state.filter;
    });
    if (!list.length) {
      grid.innerHTML = '<div class="filter-empty"><p>' + escapeHTML(emptyLabel()) + '</p></div>';
      return;
    }
    grid.innerHTML = list.map(card).join('');
    bindTilt();
    if (window.NeonUI && typeof window.NeonUI.refreshReveal === 'function') window.NeonUI.refreshReveal(grid);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    if (target.closest('[data-print-close]')) { closeModal(); return; }
    var modal = qs('.print-modal');
    if (modal && target === modal) { closeModal(); return; }

    var open = target.closest('[data-print-open]');
    if (open) {
      var id = open.getAttribute('data-print-open');
      var found = activeProducts().filter(function (product) { return String(product.id) === id; })[0];
      if (found) openModal(found);
      return;
    }

    var filter = target.closest('[data-print-filter]');
    if (filter) {
      state.filter = filter.getAttribute('data-print-filter') || 'all';
      render();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeModal();
    var open = event.target && event.target.closest ? event.target.closest('[data-print-open]') : null;
    if (open && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      open.click();
    }
  });

  function boot() {
    bindParallax();
    store.ready.then(render).catch(render);
    if (store.subscribe) store.subscribe(render);
    window.addEventListener('neon:datachange', render);
    window.addEventListener('neon:langchange', render);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
