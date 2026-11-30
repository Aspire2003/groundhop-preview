// Groundhop web app: works in the stadium without signal. The page itself is fetched fresh when
// online (so a new version shows up) and falls back to the cached copy offline. The bundle (hashed
// names) and fonts are cached on first use. 20261130131525 is replaced at build time.
const CACHE = 'groundhop-20261130131525';
// Match data files whose URL names their content (data/<name>.json?v=<hash>, src/data/files.web.ts):
// the same URL is always the same bytes, so they are served straight from here without asking the
// network, and kept across deploys -- a new build only downloads the files that really changed.
// Not versioned by build (not "groundhop-..."), so activate below leaves it alone.
const DATA_CACHE = 'gh-data-v1';
// How long the page itself may take from the network before the kept copy is shown instead.
const NAVIGATE_TIMEOUT_MS = 4000;
// Every screen's code chunk, filled in at build time, so a screen never opened before still opens offline.
const CHUNKS = ["./_expo/static/js/web/__common-d31cf0c624956ed1cd3c08c51f625b96.js","./_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js","./_expo/static/js/web/_layout-85e1c1238402223e68d4297c969ba8f4.js","./_expo/static/js/web/_layout-a9ccef190c413426d423f6089e0ade05.js","./_expo/static/js/web/[code]-1ee62b3986d70b61cd6d44d535df5606.js","./_expo/static/js/web/[doc]-44178e71961491cf31ec6bc0c57537ba.js","./_expo/static/js/web/[id]-06ebba74a12223948746010db3d00dde.js","./_expo/static/js/web/[id]-11e776fff5f16a5b1f354207860ed10c.js","./_expo/static/js/web/[id]-694a2b30e9771db6a9a8285641bd8c5b.js","./_expo/static/js/web/[id]-7ad616f74e7ecba8cddedb99aa60718d.js","./_expo/static/js/web/[id]-8f4452793a35dec4e1371f469cfa8087.js","./_expo/static/js/web/[id]-9511c9e16d307994aa28f81e90a4c9c4.js","./_expo/static/js/web/[id]-9c8c9e16a475003be68a7e428fe23233.js","./_expo/static/js/web/[id]-bec1dbc316e34acb77c63ed130374a03.js","./_expo/static/js/web/+not-found-6742a6e0c6c603ebe22d2185dc356df1.js","./_expo/static/js/web/account-11eeb3e9837fc0bda7b57b24322c84d7.js","./_expo/static/js/web/account-forgot-67d33ae7f058208a9a89577212935e39.js","./_expo/static/js/web/account-signin-22d639940796f37b0bbfc0e123fee0ac.js","./_expo/static/js/web/add-chooser-6a80c513d85d4f415a1565f520589642.js","./_expo/static/js/web/all-grounds-4178eca021d547fe66b440dc5084966a.js","./_expo/static/js/web/checkin-3e8abf347a4f641b64b034231f5c4627.js","./_expo/static/js/web/club-pick-1500cc3f422e79aa78b411083a4e5dd9.js","./_expo/static/js/web/clubs-seen-4e2cfec62a67d910ba1d6ad7ef760002.js","./_expo/static/js/web/compare-5f82868af7ff4bb1b9802cff92cd38f6.js","./_expo/static/js/web/competitions-pick-96744cee2dfe019d02f9e0500c37cf2a.js","./_expo/static/js/web/correct-ticket-63d56723292cce568fe01b0f41a40389.js","./_expo/static/js/web/countries-b2e43629a84531969ad0fcc9ef0aa8cf.js","./_expo/static/js/web/doubleheader-f4a4f4e0926aa7fd27bfaf0a1f08a877.js","./_expo/static/js/web/feedback-984574f7151deacca722d7dade26b7fd.js","./_expo/static/js/web/grounds-fb51b5c887083ea1fb56bce6099cd253.js","./_expo/static/js/web/help-b675ed2c3b781d716f13b1c58970b57c.js","./_expo/static/js/web/home-town-7d0b1ec42eb875de3b570782fa6303a0.js","./_expo/static/js/web/import-a98f83f8d41530363d396217dba4ce73.js","./_expo/static/js/web/import-undo-31bab8f7e1a394292d0511bfa4dcc17a.js","./_expo/static/js/web/index-682d4be7790af7246a0f0053d324dde7.js","./_expo/static/js/web/index-f63cbdcdd2f1f3b97aaa81256e682d05.js","./_expo/static/js/web/live-2d56ead8a2c4c72dd06a4880704d7ed7.js","./_expo/static/js/web/map-805a724a0ceba680ac0206fe21c285d7.js","./_expo/static/js/web/map-dd06a42f254070d2ef97c933e2786e5c.js","./_expo/static/js/web/match-add-878fd2649504041c3cadca52ee696ee2.js","./_expo/static/js/web/matchday-more-6cca12e2672bbd6e81341dee03fa9e3e.js","./_expo/static/js/web/maybe-97766116cac4fb79ea280d0a488599c3.js","./_expo/static/js/web/my-xi-eca456197e1b20514609f036d92c95c9.js","./_expo/static/js/web/on-this-day-2abb1e9e94e6997f1041b33eed8c557e.js","./_expo/static/js/web/passport-da666e23cc919179037d143b906f6724.js","./_expo/static/js/web/paywall-221d321347aa5688316ca82e7c62a26c.js","./_expo/static/js/web/person-ce1c0836e5f3ea56be3260c65b16b485.js","./_expo/static/js/web/photos-4fdc685aefb19eaf6fddddebec2e29bd.js","./_expo/static/js/web/planner-5e25cd1aefa78ad36d8b0e28ee96b253.js","./_expo/static/js/web/puzzle-c4ef761e242ff7e8bf87d3d8771089a7.js","./_expo/static/js/web/ranking-20b5a8c0f7e53f977a08f5e07a21e49a.js","./_expo/static/js/web/search-4347b500590f124cdfba295713605463.js","./_expo/static/js/web/season-add-d3528cb7b6bfa934d7fd562f2a54ade7.js","./_expo/static/js/web/settings-7a41c72f74ef2b74649d0f61e44da4b7.js","./_expo/static/js/web/share-ranking-de7bdcec267dc3cd3e7433f3f7624208.js","./_expo/static/js/web/share-ticket-f0308977560ebc1e4a190d12bacea1d6.js","./_expo/static/js/web/shared-trip-b5bea3dc6ac84cc50939507417bd800f.js","./_expo/static/js/web/shirt-add-18618530d522948be68c17b286da2ec7.js","./_expo/static/js/web/shirts-49e974df08422644428951e90caf003f.js","./_expo/static/js/web/sources-ec9bc94d234d54b337e9d2ff1b06351f.js","./_expo/static/js/web/tickets-0abb98dc08c1c80cd2ad8dca95e813a9.js","./_expo/static/js/web/tour-add-7c3d856b72b9adec09432662f48090dc.js","./_expo/static/js/web/trip-results-cfa8dee3acd603942273490ca5537767.js","./_expo/static/js/web/trips-2c98ca9341dbb862a1cbbf70bd4811be.js","./_expo/static/js/web/trophies-d72f8b9917a79cbec892b200d926c40c.js","./_expo/static/js/web/visit-add-630f452e0629b1cfe6ddbe5cbbec53e5.js","./_expo/static/js/web/visit-notes-87a1fdd0698b426f9ef9933bb506910f.js","./_expo/static/js/web/welcome-d01eed71587dad676ab05eb2ecbd7ac5.js","./_expo/static/js/web/wrapped-43a60aa88c90cbdb57ffa9560beeca8b.js","./_expo/static/js/web/you-50e67ee5bb13a5c0aa9dc010d1cdb5b8.js","./sql-wasm-aa0b42c828ef.wasm"];
// One code file per language (filled in at build time, not in CHUNKS): only the fan's own is kept, named
// by ?lang= in this worker's URL (the page registers sw.js?lang=<its language>), so 23 languages do not
// put 22 unused files on every phone.
const LANG_CHUNKS = {"cs":"./_expo/static/js/web/cs-5981e23b07d4bfc77cff4947caacb2c9.js","da":"./_expo/static/js/web/da-9b814d01251a4495a6d301eb6ae6fa3b.js","de":"./_expo/static/js/web/de-d62249096da2752255228ca2f1ec18dc.js","el":"./_expo/static/js/web/el-7295773420a55a7bd9912ba332d1c945.js","es":"./_expo/static/js/web/es-e274ed5ec33923add70cbefcdc299e4d.js","fi":"./_expo/static/js/web/fi-ddebbb0b42c0a4fea9e5dd91962aabe6.js","fr":"./_expo/static/js/web/fr-62a12b1fde85ed67db13e478612537ac.js","hr":"./_expo/static/js/web/hr-a69c1a6ac4251d2783cd6b3b444075c0.js","hu":"./_expo/static/js/web/hu-eee76947d10b76ed16338bca9a02f165.js","id":"./_expo/static/js/web/id-83acde73953f23b867896e4a3fe33ad1.js","it":"./_expo/static/js/web/it-a439a47ae0f770379f1d7cdb1a2c9e17.js","ja":"./_expo/static/js/web/ja-2469c177cb98e0d0ac1d0446eb091a26.js","ko":"./_expo/static/js/web/ko-a0a6afc8ed281fc7c9134cf15a337a34.js","nb":"./_expo/static/js/web/nb-8e9866322ec17032cfdeef25cdef5d94.js","nl":"./_expo/static/js/web/nl-9dccd06270626ff0228dff71601d8bc7.js","pl":"./_expo/static/js/web/pl-718569fe06dc99080f40c457384a4acd.js","pt":"./_expo/static/js/web/pt-362e9529cc6ca1b0c6cc9d54959a25af.js","pt-PT":"./_expo/static/js/web/pt-PT-e0f8e705ca02f8cfc4a50e13c0902ae9.js","ro":"./_expo/static/js/web/ro-a22ff37f010c9aafe2152bbfe29f7237.js","sr":"./_expo/static/js/web/sr-0821cfdf63f6e6ed5a4f80d9485297dd.js","sv":"./_expo/static/js/web/sv-db3859c4fd3653fb4378f72a3ef757db.js","tr":"./_expo/static/js/web/tr-078c82aa62beb57558313493151207c4.js","uk":"./_expo/static/js/web/uk-949f9f4cda68d2720872e9aab60628ce.js"};
const OWN_LANG = LANG_CHUNKS[new URL(self.location.href).searchParams.get('lang')];
// The versioned data files the first screen needs (filled in at build time): kept at install, so the
// next start reads them from here. The page usually fetched them moments ago, so this is mostly the
// browser's HTTP cache answering. Best-effort: a file that fails is simply fetched on first use.
const DATA = ["./data/web-snapshot.json?v=bce1e1af4526","./data/club-links.json?v=41c2e3e35f94","./data/club-names.json?v=525b59488efd","./data/club-crests.json?v=d4a078be9614","./data/team-grounds-openfootball.json?v=0b5e5d7fd791","./data/espn-venues.json?v=038febd552a6","./data/espn-season.json?v=6f684bc7f158","./data/team-grounds-de.json?v=933bcbbc46d2","./data/rbfa-season.json?v=d84429a5dbb9","./data/af-index.json?v=da320fafc3d0","./data/af-overlay.json?v=a0ecf2c3380d","./data/crest-local.json?v=ab3160a412ea","./data/crest-af.json?v=52216a954c23"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(['./', './index.html', './manifest.webmanifest', ...CHUNKS, ...(OWN_LANG ? [OWN_LANG] : [])]))
      .then(() => caches.open(DATA_CACHE))
      .then((c) =>
        Promise.all(DATA.map((u) => c.match(u).then((hit) => hit || fetch(u).then((res) => (res.ok ? c.put(u, res) : undefined))).catch(() => undefined))).then(() =>
          dropOtherVersions(c, DATA.map((u) => new URL(u, self.location.href).href)),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('groundhop-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

/** Removes every cached copy of the same data files under another version (one copy per file is kept). */
function dropOtherVersions(c, keepUrls) {
  const keep = new Set(keepUrls);
  const paths = new Set(keepUrls.map((u) => new URL(u).pathname));
  return c
    .keys()
    .then((keys) => Promise.all(keys.filter((k) => !keep.has(k.url) && paths.has(new URL(k.url).pathname)).map((k) => c.delete(k))))
    .catch(() => undefined);
}

/** A versioned data file: from the data cache, else the network (then kept, and older versions of
 * the same file dropped). Offline and not cached yet: an unversioned copy an older build kept. */
function versionedData(req) {
  return caches.open(DATA_CACHE).then((c) =>
    c.match(req).then(
      (hit) =>
        hit ||
        fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              c.put(req, copy)
                .then(() => dropOtherVersions(c, [req.url]))
                .catch(() => undefined);
            }
            return res;
          })
          .catch(() => caches.match(req, { ignoreSearch: true }).then((old) => old || Promise.reject(new Error('offline')))),
    ),
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // The separate pages next to the app (password reset, admin) are not the app shell: never store them as index.html.
  if (/\/(wachtwoord|beheer)\//.test(new URL(req.url).pathname)) return;
  // The travel-time proxy (server/route-proxy.js) is never cached here: its answers come from the network only.
  if (/\/api\//.test(new URL(req.url).pathname)) return;
  if (req.mode === 'navigate') {
    // Fresh when the network answers in time, else the kept copy: a connection that accepts the
    // request and then says nothing (a full stadium) must not leave a white screen while a good
    // copy sits right here. The slow answer is still kept for the next start when it does arrive.
    // Only a real page is kept: an error page stored as index.html would be the app, offline.
    const fresh = fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
      }
      return res;
    });
    const kept = () => caches.match('./index.html');
    event.respondWith(
      new Promise((resolve, reject) => {
        let settled = false;
        const done = (res) => {
          if (settled) return;
          settled = true;
          resolve(res);
        };
        const timer = setTimeout(() => kept().then((hit) => hit && done(hit)), NAVIGATE_TIMEOUT_MS);
        fresh
          .then((res) => {
            clearTimeout(timer);
            done(res);
          })
          .catch(() => {
            clearTimeout(timer);
            kept().then((hit) => (hit ? done(hit) : settled || reject(new Error('offline'))));
          });
      }),
    );
    return;
  }
  const url = new URL(req.url);
  const path = url.pathname;
  if (path.includes('/data/') && url.searchParams.has('v')) {
    event.respondWith(versionedData(req));
    return;
  }
  // Other data (the historic archive, an older page's unversioned request) and the version file:
  // fresh when online (new results, new version), the cached copy offline.
  if (path.includes('/data/') || path.endsWith('/version.json')) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req)),
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});

// "Op deze dag" web push (server/push-cron/ sends it at 9:00 local time on a day with a memory):
// the payload is { title, body, ticketId }. A push must always show a notification, so an unreadable
// payload still shows the plain title. The tag makes a second one the same day replace the first.
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = {};
  }
  const title = typeof payload.title === 'string' && payload.title ? payload.title : 'Op deze dag';
  const body = typeof payload.body === 'string' ? payload.body : '';
  const ticketId = typeof payload.ticketId === 'string' ? payload.ticketId : '';
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: new URL('icon-192.png', self.registration.scope).href,
      badge: new URL('icon-192.png', self.registration.scope).href,
      tag: 'on-this-day',
      data: { ticketId },
    }),
  );
});

// Tapping it opens that memory (/on-this-day?id=<ticketId>) in the open app, or a new window.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const ticketId = event.notification.data && event.notification.data.ticketId;
  const url = new URL('on-this-day' + (ticketId ? '?id=' + encodeURIComponent(ticketId) : ''), self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const own = list.find((c) => new URL(c.url).origin === self.location.origin);
      if (own) {
        return own
          .navigate(url)
          .then((c) => (c || own).focus())
          .catch(() => self.clients.openWindow(url));
      }
      return self.clients.openWindow(url);
    }),
  );
});
