/* ==========================================================================
   NÉON MEDIA — إشعارات إجبارية لكل زائر
   - طلب إذن المتصفح تلقائيًا عند أول زيارة، والاشتراك فور الموافقة.
   - من لم يسمح بالإذن: يظهر له الإشعار داخل الموقع عند فتحه (بدون إذن).
   - لا يمسّ localStorage/sessionStorage إلا بمفاتيح تفضيل بسيطة، ولا يسجّل خروجًا.
   ========================================================================== */
(function () {
  'use strict';

  var API_BASE = window.NEON_API_BASE || (/pages\.dev$/.test(location.hostname) ? location.origin : 'https://neon-media-admin.pages.dev');
  API_BASE = String(API_BASE).replace(/\/$/, '');

  var PREF_KEY = 'neonPushEnabled';
  var ASK_KEY = 'neonPushAsked';
  var SEEN_KEY = 'neonSeenPushCampaigns';

  var supported = 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;
  var active = false;
  var fab = null;
  var promptEl = null;

  function lang() { return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar'; }

  var LABELS = {
    ar: {
      on: 'فعّل إشعارات الجوال',
      enabled: 'الإشعارات مفعّلة',
      denied: 'الإشعارات مرفوضة من المتصفح — فعّلها من إعدادات الموقع',
      unsupported: 'هذا المتصفح لا يدعم إشعارات الجوال',
      failed: 'تعذر تفعيل الإشعارات — حاول مرة أخرى',
      needServer: 'خدمة الإشعارات غير مفعّلة بعد من الأدمن',
      prompt: 'فعّل الإشعارات لتصلك العروض فورًا',
      promptBtn: 'تفعيل',
      close: 'إغلاق',
      open: 'فتح الإشعار',
      emptyTitle: 'إشعار من نِيون ميديا'
    },
    en: {
      on: 'Enable mobile alerts',
      enabled: 'Alerts enabled',
      denied: 'Notifications are blocked — enable them from site settings',
      unsupported: 'This browser does not support mobile alerts',
      failed: 'Could not enable alerts — please try again',
      needServer: 'Alerts are not configured on the server yet',
      prompt: 'Enable alerts to get offers instantly',
      promptBtn: 'Enable',
      close: 'Close',
      open: 'Open offer',
      emptyTitle: 'Notice from NEON MEDIA'
    }
  };

  function text(key) { return (LABELS[lang()] || LABELS.ar)[key] || key; }

  var svg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';

  function addStyles() {
    if (document.getElementById('neonPushStyles')) return;
    var css = document.createElement('style');
    css.id = 'neonPushStyles';
    css.textContent =
      '.neon-push-fab svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
      '.neon-push-fab.is-on{background:linear-gradient(135deg,rgba(53,245,160,.95),rgba(34,211,238,.85));color:#041014}' +
      '.neon-push-toast{position:fixed;z-index:1060;bottom:5.4rem;inset-inline-end:1.1rem;max-width:min(280px,calc(100vw - 2rem));' +
      'padding:.7rem .9rem;border-radius:12px;border:1px solid rgba(34,211,238,.45);background:rgba(8,14,26,.94);' +
      'color:#e6fbff;font-size:12px;line-height:1.6;box-shadow:0 0 24px rgba(34,211,238,.22)}' +
      '.neon-push-prompt{position:fixed;z-index:1055;bottom:5.4rem;inset-inline-start:1.1rem;max-width:min(320px,calc(100vw - 2rem));' +
      'display:flex;align-items:center;gap:.7rem;padding:.7rem .8rem;border-radius:12px;border:1px solid rgba(53,245,160,.4);' +
      'background:rgba(8,14,26,.95);color:#e9fff7;font-size:12px;line-height:1.5;box-shadow:0 0 24px rgba(53,245,160,.18)}' +
      '.neon-push-prompt span{flex:1}' +
      '.neon-push-prompt button{flex:0 0 auto;border:0;border-radius:9px;padding:.4rem .75rem;cursor:pointer;' +
      'background:linear-gradient(135deg,rgba(53,245,160,.95),rgba(34,211,238,.85));color:#041014;font-weight:700;font-size:12px}' +
      '.neon-campaign-backdrop{position:fixed;z-index:1200;inset:0;display:grid;place-items:center;padding:1rem;' +
      'background:rgba(2,6,14,.76);backdrop-filter:blur(6px)}' +
      '.neon-campaign-card{width:min(420px,100%);border-radius:18px;padding:1.4rem;' +
      'border:1px solid rgba(34,211,238,.45);background:linear-gradient(145deg,rgba(10,18,32,.98),rgba(8,30,38,.96));' +
      'color:#e8fbff;box-shadow:0 18px 60px rgba(0,0,0,.55),0 0 28px rgba(34,211,238,.18)}' +
      '.neon-campaign-card h2{margin:0 0 .7rem;font-size:1.15rem;line-height:1.4;color:#fff}' +
      '.neon-campaign-card p{margin:0 0 1.2rem;font-size:.94rem;line-height:1.75;white-space:pre-wrap;color:#d5f3fa}' +
      '.neon-campaign-actions{display:flex;flex-wrap:wrap;gap:.6rem;justify-content:flex-end}' +
      '.neon-campaign-btn{border:0;border-radius:10px;padding:.55rem 1rem;cursor:pointer;font-size:.88rem;font-weight:700;' +
      'background:linear-gradient(135deg,rgba(53,245,160,.95),rgba(34,211,238,.85));color:#041014;text-decoration:none}' +
      '.neon-campaign-btn--ghost{background:transparent;border:1px solid rgba(148,163,184,.45);color:#e8fbff}' +
      '@media(min-width:576px){.neon-push-toast{bottom:6.2rem;inset-inline-end:1.4rem;font-size:13px}' +
      '.neon-push-prompt{bottom:6.2rem;inset-inline-start:1.4rem;font-size:13px}}';
    document.head.appendChild(css);
  }

  var toastTimer = null;
  function notify(message) {
    var box = document.getElementById('neonPushToast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'neonPushToast';
      box.className = 'neon-push-toast';
      box.setAttribute('data-neon-push-ui', '');
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    box.textContent = message;
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.hidden = true; }, 4200);
  }

  function setLabel(button) {
    if (!button) return;
    button.innerHTML = svg;
    var label = active ? text('enabled') : text('on');
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function urlBase64ToUint8Array(value) {
    var padding = '='.repeat((4 - (value.length % 4)) % 4);
    var base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
    var binary = atob(base64);
    var output = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) output[i] = binary.charCodeAt(i);
    return output;
  }

  function audience() {
    try {
      var cloud = window.NeonCloud;
      var user = cloud && typeof cloud.getCustomerUser === 'function' ? cloud.getCustomerUser() : null;
      if (user && user.uid) return { audience: 'registered', userId: user.uid };
    } catch (error) { /* الزائر */ }
    return { audience: 'visitor', userId: '' };
  }

  async function saveSubscription(subscription, action) {
    var info = audience();
    var response = await fetch(API_BASE + '/api/public/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: action || 'subscribe',
        endpoint: subscription.endpoint,
        keys: {
          p256dh: subscription.toJSON().keys && subscription.toJSON().keys.p256dh,
          auth: subscription.toJSON().keys && subscription.toJSON().keys.auth
        },
        audience: info.audience,
        userId: info.userId
      })
    });
    if (!response.ok) throw new Error('subscribe failed');
  }

  async function subscribe() {
    var configResponse = await fetch(API_BASE + '/api/public/push/config', { cache: 'no-store' });
    var config = await configResponse.json().catch(function () { return {}; });
    if (!configResponse.ok || !config.publicKey) { notify(text('needServer')); return false; }

    await navigator.serviceWorker.register('./sw.js');
    var registration = await navigator.serviceWorker.ready;
    var subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(config.publicKey)
      });
    }
    await saveSubscription(subscription);
    try { localStorage.setItem(PREF_KEY, '1'); } catch (error) { /* تفضيل فقط */ }
    active = true;
    setLabel(fab);
    hidePrompt();
    return true;
  }

  async function syncExisting() {
    if (!supported || Notification.permission !== 'granted') return false;
    try {
      await subscribe();
      return true;
    } catch (error) {
      return false;
    }
  }

  function askedBefore() {
    try { return localStorage.getItem(ASK_KEY) === '1'; } catch (error) { return false; }
  }

  function markAsked() {
    try { localStorage.setItem(ASK_KEY, '1'); } catch (error) { /* تفضيل فقط */ }
  }

  async function askPermission(force) {
    if (!supported) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;
    if (!force && askedBefore()) return false;
    markAsked();
    try {
      var permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      return false;
    }
  }

  async function enable(button) {
    if (!supported) { notify(text('unsupported')); return; }
    if (Notification.permission === 'denied') { notify(text('denied')); return; }
    var granted = await askPermission(true);
    if (!granted) { notify(text('denied')); return; }

    if (button) button.disabled = true;
    try {
      var ok = await subscribe();
      if (ok) notify(text('enabled'));
    } catch (error) {
      notify(text('failed'));
    } finally {
      if (button) button.disabled = false;
    }
  }

  function showPrompt() {
    if (!supported || Notification.permission !== 'default' || promptEl) return;
    promptEl = document.createElement('div');
    promptEl.className = 'neon-push-prompt';
    promptEl.setAttribute('data-neon-push-ui', '');

    var label = document.createElement('span');
    label.textContent = text('prompt');
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = text('promptBtn');
    button.addEventListener('click', function () { enable(button); });

    promptEl.appendChild(label);
    promptEl.appendChild(button);
    document.body.appendChild(promptEl);
  }

  function hidePrompt() {
    if (promptEl && promptEl.parentNode) promptEl.parentNode.removeChild(promptEl);
    promptEl = null;
  }

  function refreshPromptText() {
    if (!promptEl) return;
    var span = promptEl.querySelector('span');
    var button = promptEl.querySelector('button');
    if (span) span.textContent = text('prompt');
    if (button) button.textContent = text('promptBtn');
  }

  function readSeen() {
    try {
      var value = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) {
      return [];
    }
  }

  function markSeen(id) {
    var seen = readSeen();
    if (seen.indexOf(id) < 0) seen.push(id);
    if (seen.length > 100) seen = seen.slice(-100);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (error) { /* تفضيل فقط */ }
  }

  function campaignUrl(value) {
    var raw = String(value || '').trim();
    if (!raw) return './';
    try {
      var url = new URL(raw, location.href);
      if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
    } catch (error) { /* تجاهل */ }
    return './';
  }

  var campaignQueue = [];
  var campaignOpen = false;

  function closeCampaign(backdrop) {
    if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
    campaignOpen = false;
    showNextCampaign();
  }

  function showNextCampaign() {
    if (campaignOpen || !campaignQueue.length) return;
    var campaign = campaignQueue.shift();
    markSeen(campaign.id);

    var backdrop = document.createElement('div');
    backdrop.className = 'neon-campaign-backdrop';
    backdrop.setAttribute('data-neon-campaign-ui', '');
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');

    var card = document.createElement('div');
    card.className = 'neon-campaign-card';

    var title = document.createElement('h2');
    title.textContent = String(campaign.title || text('emptyTitle')).slice(0, 120);

    var body = document.createElement('p');
    body.textContent = String(campaign.body || '').slice(0, 400);

    var actions = document.createElement('div');
    actions.className = 'neon-campaign-actions';

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'neon-campaign-btn neon-campaign-btn--ghost';
    close.textContent = text('close');
    close.addEventListener('click', function () { closeCampaign(backdrop); });

    actions.appendChild(close);

    var open = document.createElement('a');
    open.className = 'neon-campaign-btn';
    open.href = campaignUrl(campaign.url);
    open.textContent = text('open');
    open.addEventListener('click', function (event) {
      event.preventDefault();
      var target = open.href;
      closeCampaign(backdrop);
      location.href = target;
    });
    actions.appendChild(open);

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(actions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    campaignOpen = true;
  }

  function queueCampaigns(list) {
    var seen = readSeen();
    (list || []).forEach(function (campaign) {
      if (!campaign || !campaign.id || seen.indexOf(campaign.id) >= 0) return;
      if (campaignQueue.some(function (item) { return item.id === campaign.id; })) return;
      campaignQueue.push(campaign);
    });
    showNextCampaign();
  }

  async function loadCampaigns() {
    try {
      var response = await fetch(API_BASE + '/api/public/push/campaigns', { cache: 'no-store' });
      if (!response.ok) return;
      var payload = await response.json().catch(function () { return {}; });
      if (payload && Array.isArray(payload.campaigns)) queueCampaigns(payload.campaigns.slice(0, 3));
    } catch (error) { /* بدون اتصال: لا يوجد إشعار داخل الموقع */ }
  }

  function init() {
    addStyles();

    var stack = document.querySelector('.floating-stack');
    fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'float-btn neon-push-fab';
    fab.setAttribute('data-neon-push-ui', '');
    fab.addEventListener('click', function () { enable(fab); });
    setLabel(fab);

    if (stack) {
      stack.appendChild(fab);
    } else {
      fab.style.position = 'fixed';
      fab.style.zIndex = '1045';
      fab.style.bottom = '1.4rem';
      fab.style.insetInlineEnd = '1.4rem';
      document.body.appendChild(fab);
    }

    window.addEventListener('neon:langchange', function () {
      setLabel(fab);
      refreshPromptText();
    });

    if (Notification.permission === 'granted') {
      syncExisting().then(function (ok) { if (!ok) notify(text('failed')); });
    } else if (Notification.permission === 'default') {
      showPrompt();
      askPermission(false).then(function (granted) {
        if (granted) subscribe().catch(function () { notify(text('failed')); });
      });
      var onInteraction = function () {
        if (Notification.permission !== 'default') return;
        askPermission(true).then(function (granted) {
          if (granted) subscribe().catch(function () { notify(text('failed')); });
        });
      };
      window.addEventListener('pointerdown', onInteraction, { once: true, capture: true });
      window.addEventListener('keydown', onInteraction, { once: true, capture: true });
    }

    loadCampaigns();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
