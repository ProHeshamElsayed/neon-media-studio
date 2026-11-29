/* ==========================================================================
   NÉON MEDIA — Print shop shortcut
   أيقونة «المطبعة» مميزة تفتح صفحة print.html من أي صفحة عامة.
   تتولى هي لغتها بنفسها لذلك مستبعدة من الترجمة الآلية (data-neon-print-ui).
   ========================================================================== */
(function () {
  'use strict';

  if (document.getElementById('neonPrintShortcut')) return;
  if (location.pathname.replace(/\/+$/, '').endsWith('/print.html')) return;

  var PRINTER = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/>' +
    '<path d="M6 18H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 6h10"/>' +
    '</svg>';

  function addStyles() {
    if (document.getElementById('neonPrintStyles')) return;
    var css = document.createElement('style');
    css.id = 'neonPrintStyles';
    css.textContent =
      '.neon-print-fab{background:linear-gradient(135deg,#ff4fd8 0%,#7a5cff 55%,#00e5ff 100%)!important;' +
      'border-color:rgba(255,255,255,.55)!important;color:#fff!important;' +
      'box-shadow:0 0 0 1px rgba(255,79,216,.35),0 12px 34px -8px rgba(255,79,216,.7)!important}' +
      '.neon-print-fab svg{width:22px;height:22px;stroke-width:1.9}' +
      '.neon-print-fab__label{position:absolute;inset-inline-end:calc(100% + .55rem);top:50%;transform:translateY(-50%);' +
      'white-space:nowrap;pointer-events:none;padding:.32rem .62rem;border-radius:999px;' +
      'border:1px solid rgba(255,79,216,.5);background:rgba(8,12,22,.92);color:#ffb7ee;' +
      'font-size:11px;font-weight:800;line-height:1;letter-spacing:.01em;box-shadow:0 6px 20px rgba(0,0,0,.45)}' +
      '[dir="ltr"] .neon-print-fab__label{inset-inline-end:auto;inset-inline-start:calc(100% + .55rem)}' +
      '.neon-print-fab:hover .neon-print-fab__label{color:#fff;border-color:#ff4fd8}' +
      '@media(max-width:575.98px){.neon-print-fab__label{font-size:10px;padding:.28rem .5rem}}';
    document.head.appendChild(css);
  }

  function label() {
    return (window.NeonI18n && window.NeonI18n.getLang() === 'en') ? 'Printing' : 'المطبعة';
  }

  function setLabel(link) {
    var text = label();
    link.innerHTML = PRINTER + '<span class="neon-print-fab__label">' + text + '</span>';
    link.setAttribute('aria-label', text);
    link.title = text;
  }

  function init() {
    addStyles();
    var link = document.createElement('a');
    link.id = 'neonPrintShortcut';
    link.className = 'float-btn neon-print-fab';
    link.href = 'print.html';
    link.setAttribute('data-neon-print-ui', '');
    setLabel(link);

    var stack = document.querySelector('.floating-stack');
    if (stack) {
      stack.insertBefore(link, stack.firstChild);
    } else {
      link.style.position = 'fixed';
      link.style.zIndex = '1044';
      link.style.bottom = '5.2rem';
      link.style.insetInlineEnd = '1.4rem';
      document.body.appendChild(link);
    }

    window.addEventListener('neon:langchange', function () { setLabel(link); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
