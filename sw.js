/* ==========================================================================
   NÉON MEDIA — Service Worker (PWA)
   - HTML / CSS / JS : network-first حتى تظهر التعديلات فورًا
   - الصور والخطوط : cache-first لتسريع التحميل
   - يعمل offline بشكل محدود (الصفحات الأساسية + الهوية البصرية)
   ملاحظة: كل المسارات نسبية لتعمل على Netlify وGitHub Pages معًا.
   ========================================================================== */
const CACHE_NAME = 'neon-media-v15';

const PRECACHE = [
  './',
  './index.html',
  './contact.html',
  './account.html',
  './track.html',
  './blog.html',
  './print.html',
  './site.webmanifest',
  './glass.css',
  './home.css',
  './home.js',
  './app.js',
  './base.css',
  './vec-designer.webp',
  './vec-photographer.webp',
  './vec-marketer.webp',
  './vec-about.webp',
  './vec-services.webp',
  './vec-works.webp',
  './vec-contact.webp',
  './vec-scene-about.webp',
  './components.css',
  './chatbot.js',
  './assets/css/base.css',
  './assets/css/home.css',
  './assets/css/components.css',
  './assets/css/glass.css',
  './assets/css/extras.css',
  './assets/css/header-icons.css',
  './assets/css/print-gallery.css',
  './assets/js/app.js',
  './assets/js/store.js',
  './assets/js/i18n.js',
  './assets/js/countries.js',
  './assets/js/push.js',
  './assets/js/print.js',
  './assets/js/print-shortcut.js',
  './assets/js/home.js',
  './assets/img/logo.svg',
  './assets/img/icon-192.png',
  './assets/img/icon-512.png',
  './assets/img/icon-maskable-512.png'
];

const OFFLINE_URL = './index.html';

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return Promise.all(PRECACHE.map(function (url) {
          return cache.add(new Request(url, { credentials: 'same-origin' })).catch(function () {});
        }));
      })
      .catch(function () {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isAsset(pathname) {
  return /\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf)$/i.test(pathname);
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('admin') !== -1) return;

  // الصور والخطوط: من الكاش أولًا مع تحديث في الخلفية
  if (isAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then(function (cached) {
        const network = fetch(request).then(function (response) {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        }).catch(function () { return cached; });
        return cached || network;
      })
    );
    return;
  }

  // الصفحات والملفات النصية: من الشبكة أولًا
  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
      }
      return response;
    }).catch(function () {
      return caches.match(request).then(function (cached) {
        return cached || caches.match(OFFLINE_URL);
      });
    })
  );
});

/* إشعارات العملاء: تظهر على الموبايل حتى لو الموقع مش مفتوح. */
self.addEventListener('push', function (event) {
  var payload = {};
  if (event.data) {
    try { payload = event.data.json(); }
    catch (error) { payload = { body: event.data.text() }; }
  }
  var title = String(payload.title || 'نِيون ميديا').slice(0, 120);
  var options = {
    body: String(payload.body || '').slice(0, 400),
    icon: payload.icon || './assets/img/icon-192.png',
    badge: payload.badge || './assets/img/icon-192.png',
    tag: payload.tag || 'neon-media',
    lang: 'ar',
    dir: 'rtl',
    data: { url: String(payload.url || './') }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target;
  try {
    target = new URL(event.notification.data && event.notification.data.url || './', self.location.origin);
    if (target.origin !== self.location.origin) target = new URL('./', self.location.origin);
  } catch (error) {
    target = new URL('./', self.location.origin);
  }
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].url === target.href && 'focus' in list[i]) return list[i].focus();
    }
    if (clients.openWindow) return clients.openWindow(target.href);
  }));
});
