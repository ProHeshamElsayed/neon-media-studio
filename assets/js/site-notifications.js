/* ==========================================================================
   NÉON MEDIA — إشعارات الموقع فقط
   ------------------------------------------------------------
   لا يوجد Web Push: لا إذن Notification، لا اشتراك، لا خدمة دفع.
   الحملات تظهر داخل الصفحة مرة واحدة لكل جهاز عبر neonSeenPushCampaigns.
   جرس الهيدر / لوحة الإشعارات تظل مسؤولة عن التنبيهات المعتادة.
   ========================================================================== */
(function () {
  'use strict';

  var API_BASE = window.NEON_API_BASE || (/pages\.dev$/.test(location.hostname) ? location.origin : 'https://neon-media-admin.pages.dev');
  API_BASE = String(API_BASE).replace(/\/$/, '');
  var SEEN_KEY = 'neonSeenPushCampaigns';

  var LABELS = {
    ar: { close: 'إغلاق', open: 'فتح الإشعار', emptyTitle: 'إشعار من نِيون ميديا' },
    en: { close: 'Close', open: 'Open offer', emptyTitle: 'Notice from NEON MEDIA' }
  };

  function lang() { return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ar'; }
  function text(key) { return (LABELS[lang()] || LABELS.ar)[key] || key; }

  function addStyles() {
    if (document.getElementById('neonSiteNotifyStyles')) return;
    var css = document.createElement('style');
    css.id = 'neonSiteNotifyStyles';
    css.textContent =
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
      '.neon-campaign-btn--ghost{background:transparent;border:1px solid rgba(148,163,184,.45);color:#e8fbff}';
    document.head.appendChild(css);
  }

  function readSeen() {
    try {
      var value = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]');
      return Array.isArray(value) ? value : [];
    } catch (error) { return []; }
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
    loadCampaigns();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
