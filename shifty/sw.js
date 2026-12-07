/* Filled with exact content-hashed asset paths by scripts/build-sw.mjs. */
const BUILD_ID = '226781fec79f9cac';
const BUILD_ASSETS = ["analytics.js","apple-touch-icon.png","assets/HelveticaNowDisplay-Bold-BGYpzFMi.woff2","assets/HelveticaNowDisplay-BoldIta-BuI1WF-T.woff2","assets/HelveticaNowDisplay-ExtraBold-ClwT3d5s.woff2","assets/HelveticaNowDisplay-Medium-BLBjukeX.woff2","assets/HelveticaNowDisplay-RegIta-uoI5y9PA.woff2","assets/HelveticaNowDisplay-Regular-Cte0Ds4x.woff2","assets/chat-pickers-nn7_vk_v.js","assets/emoji-composer-BHehXujr.js","assets/main-B808rxHP.js","assets/main-BiCwOzuY.css","chat.html","icon.svg","index.html","itzat-school-logo.jpg","manifest.webmanifest","schedule-icon-192.png","schedule-icon-512.png","schedule-icon-maskable.png","schedule.html","startup.css","startup.js","theme-init.js"];
const BUILD_SHELLS = {"index.html":"<!doctype html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"google-adsense-account\" content=\"ca-pub-4086740862036998\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#512393\"><meta name=\"description\" content=\"Choose your school view in Itz'at Schedule Assistant V5.8.\"><title>Itz'at Schedule Assistant V5.8</title><link rel=\"icon\" href=\"./icon.svg\"><link rel=\"manifest\" href=\"./manifest.webmanifest\"><link rel=\"apple-touch-icon\" href=\"./apple-touch-icon.png\"><script src=\"./theme-init.js\"></script><script defer src=\"./analytics.js\"></script><style>html{background:#f7f4fd}html[data-account-theme=dark]{background:#1d1728}</style><link rel=\"stylesheet\" href=\"./startup.css\">  <script type=\"module\" crossorigin src=\"./assets/emoji-composer-BHehXujr.js\"></script>\n  <script type=\"module\" crossorigin src=\"./assets/main-B808rxHP.js\"></script>\n  <link rel=\"stylesheet\" crossorigin href=\"./assets/main-BiCwOzuY.css\">\n</head><body><div id=\"startup-progress\" class=\"startup-progress\" role=\"progressbar\" aria-label=\"Loading Schedule Assistant\" aria-valuenow=\"0\" data-label=\"0%\"><span aria-hidden=\"true\">0%</span></div><div id=\"app\"></div><script src=\"./startup.js\"></script><noscript><style>.startup-progress{display:none}</style><p>Turn on JavaScript to open Schedule Assistant.</p></noscript></body></html>\r\n","schedule.html":"<!doctype html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"google-adsense-account\" content=\"ca-pub-4086740862036998\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#512393\"><meta name=\"description\" content=\"School timetables, cycle dates and approved announcements in Itz'at Schedule Assistant.\"><title>Schedule Assistant V5.8 · Schedule</title><link rel=\"icon\" href=\"./icon.svg\"><link rel=\"manifest\" href=\"./manifest.webmanifest\"><link rel=\"apple-touch-icon\" href=\"./apple-touch-icon.png\"><script src=\"./theme-init.js\"></script><script defer src=\"./analytics.js\"></script><style>html{background:#f7f4fd}html[data-account-theme=dark]{background:#1d1728}</style><link rel=\"stylesheet\" href=\"./startup.css\">  <script type=\"module\" crossorigin src=\"./assets/emoji-composer-BHehXujr.js\"></script>\n  <script type=\"module\" crossorigin src=\"./assets/main-B808rxHP.js\"></script>\n  <link rel=\"stylesheet\" crossorigin href=\"./assets/main-BiCwOzuY.css\">\n</head><body><div id=\"startup-progress\" class=\"startup-progress\" role=\"progressbar\" aria-label=\"Loading Schedule Assistant\" aria-valuenow=\"0\" data-label=\"0%\"><span aria-hidden=\"true\">0%</span></div><div id=\"app\"></div><script src=\"./startup.js\"></script><noscript><style>.startup-progress{display:none}</style><p>Turn on JavaScript to open Schedule Assistant.</p></noscript></body></html>\r\n","chat.html":"<!doctype html>\r\n<html lang=\"en\">\r\n  <head>\r\n    <meta charset=\"UTF-8\">\r\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n    <meta name=\"theme-color\" content=\"#512393\">\r\n    <title>Itz’at Chat</title>\r\n    <link rel=\"icon\" type=\"image/svg+xml\" href=\"./icon.svg\">\r\n  <script src=\"./theme-init.js\"></script><script defer src=\"./analytics.js\"></script><style>html{background:#f7f4fd}html[data-account-theme=dark]{background:#1d1728}</style><link rel=\"stylesheet\" href=\"./startup.css\">  <script type=\"module\" crossorigin src=\"./assets/emoji-composer-BHehXujr.js\"></script>\n  <script type=\"module\" crossorigin src=\"./assets/main-B808rxHP.js\"></script>\n  <link rel=\"stylesheet\" crossorigin href=\"./assets/main-BiCwOzuY.css\">\n</head>\r\n  <body>\r\n    <div id=\"startup-progress\" class=\"startup-progress\" role=\"progressbar\" aria-label=\"Loading Schedule Assistant\" aria-valuenow=\"0\" data-label=\"0%\"><span aria-hidden=\"true\">0%</span></div><div id=\"app\"></div><script src=\"./startup.js\"></script>\r\r\n  <noscript><style>.startup-progress{display:none}</style><p>Turn on JavaScript to open Schedule Assistant.</p></noscript></body>\r\n</html>\r\n"};
const htmlPaths = Object.keys(BUILD_SHELLS);
const scope = new URL(self.registration.scope);
// Several GitHub Pages projects can share an origin. Keep their caches separate.
const CACHE_PREFIX = `isa-shell-${encodeURIComponent(scope.pathname)}-`;
const CACHE = `${CACHE_PREFIX}${BUILD_ID}`;
const assetURLs = new Set(BUILD_ASSETS.map(path => new URL(path, scope).href));
const shellURL = new URL('index.html', scope).href;
const htmlURLs = new Map(htmlPaths.map(path=>[new URL(path,scope).href,path]));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll([...assetURLs].filter(url=>!htmlURLs.has(url)).map(url=>new Request(url,{cache:'reload'})));
    for(const [url,path] of htmlURLs)await cache.put(url,new Response(BUILD_SHELLS[path],{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  }));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
});
const reminderTitles = {'next-class': 'Next class', 'class-end': 'Class ending soon', announcements: 'School announcement', updates: 'ISA Updates'};
self.addEventListener('push', event => {
  let reminder;
  try { reminder = event.data?.json(); } catch { return; }
  if (!Object.hasOwn(reminderTitles, reminder?.kind) || typeof reminder.body !== 'string' || !/^[a-z0-9-]{1,32}$/.test(reminder.tag)) return;
  event.waitUntil(self.registration.showNotification(reminderTitles[reminder.kind], {
    body: reminder.body,
    icon: new URL('schedule-icon-192.png', scope).href,
    tag: 'isa-class-' + reminder.tag,
    data: {kind: reminder.kind}
  }));
});
self.addEventListener('notificationclick', event => {
  const kind = event.notification.data?.kind;
  if (!Object.hasOwn(reminderTitles, kind)) return;
  event.notification.close();
  const target = new URL(kind === 'updates' || kind === 'announcements' ? 'schedule.html#updates' : 'schedule.html#schedule', scope);
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    const existing = windows.find(client => {
      const url = new URL(client.url);
      return url.origin === target.origin && url.pathname === target.pathname;
    });
    if (existing) {
      const client = existing.url === target.href ? existing : await existing.navigate(target.href);
      if (client) return client.focus();
    }
    return self.clients.openWindow(target.href);
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || /\/(?:auth|admin|api)(?:\/|$)/i.test(url.pathname)) return;
  // The worker never caches API responses or credential-bearing requests.
  if (request.headers.has('authorization') || url.search) return;
  // A section fragment identifies a view within the cached page. Keep auth fragments on the network.
  if (request.mode === 'navigate' && /^#[a-z-]+$/.test(url.hash)) url.hash = '';
  if (assetURLs.has(url.href) && request.mode !== 'navigate') {
    event.respondWith(caches.open(CACHE).then(async cache => {
      const saved = await cache.match(request);
      return saved || fetch(request);
    }));
    return;
  }
  if (request.mode === 'navigate' && (url.pathname === scope.pathname || htmlURLs.has(url.href))) {
    // Match the HTML to this worker's hashed bundle; upgrades activate together.
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(url.pathname===scope.pathname?shellURL:url.href)) || fetch(request)));
  }
});
