/* ==========================================================================
   NÉON MEDIA — Print shop page
   يقرأ منتجات المطبعة من NeonStore (قابلة للتعديل من لوحة التحكم)
   ويعرضها مع فلترة وسعر بالعملة المختارة. أي نص عربي جديد يُترجم تلقائيًا.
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

  function isEnglish() {
    return !!(window.NeonI18n && window.NeonI18n.getLang() === 'en');
  }

  var allLabel = function () { return isEnglish() ? 'All products' : 'كل المنتجات'; };
  var orderLabel = function () { return isEnglish() ? 'Order now' : 'اطلب الآن'; };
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

  function card(product) {
    var features = Array.isArray(product.features) ? product.features.slice(0, 4) : [];
    var title = String(product.title || '');
    var badge = product.badge
      ? '<span class="service-badge">' + escapeHTML(product.badge) + '</span>'
      : '';
    var price = store.formatPrice(product.price);
    return '' +
      '<article class="card-neon spotlight service-card' + (product.featured ? ' service-card--featured' : '') + '" data-reveal data-print-card="' + escapeHTML(product.id) + '">' +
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
            '<a class="service-order-btn" data-i18n-ui data-print-order="' + escapeHTML(product.id) + '"' +
            ' href="' + escapeHTML(store.whatsappLink(message(title))) + '"' +
            ' target="_blank" rel="noopener noreferrer" aria-label="' + escapeHTML(title) + '">' + escapeHTML(orderLabel()) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function render() {
    var grid = qs('#printGrid');
    var filters = qs('#printFilters');
    if (!grid) return;

    var products = activeProducts();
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
    if (window.NeonUI && typeof window.NeonUI.refreshReveal === 'function') window.NeonUI.refreshReveal(grid);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var filter = target && target.closest ? target.closest('[data-print-filter]') : null;
    if (filter) {
      state.filter = filter.getAttribute('data-print-filter') || 'all';
      render();
    }
  });

  function boot() {
    store.ready.then(render).catch(render);
    if (store.subscribe) store.subscribe(render);
    window.addEventListener('neon:datachange', render);
    window.addEventListener('neon:langchange', render);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
