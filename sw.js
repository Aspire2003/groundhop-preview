// Groundhop web app: works in the stadium without signal. The page itself is fetched fresh when
// online (so a new version shows up) and falls back to the cached copy offline. The bundle (hashed
// names) and fonts are cached on first use. 20261207193854 is replaced at build time.
const CACHE = 'groundhop-20261207193854';
// Match data files whose URL names their content (data/<name>.json?v=<hash>, src/data/files.web.ts):
// the same URL is always the same bytes, so they are served straight from here without asking the
// network, and kept across deploys -- a new build only downloads the files that really changed.
// Not versioned by build (not "groundhop-..."), so activate below leaves it alone.
const DATA_CACHE = 'gh-data-v1';
// How long the page itself may take from the network before the kept copy is shown instead.
const NAVIGATE_TIMEOUT_MS = 4000;
// Every screen's code chunk, filled in at build time, so a screen never opened before still opens offline.
const CHUNKS = ["./_expo/static/js/web/+not-found-6742a6e0c6c603ebe22d2185dc356df1.js","./_expo/static/js/web/[code]-d8024b035c0ce80844accc22eb605559.js","./_expo/static/js/web/[doc]-054b5fd3efcddd05790bb1dc75d697e6.js","./_expo/static/js/web/[id]-4212747d97bd76e7a5e8e506151dd43b.js","./_expo/static/js/web/[id]-702d110d01768f5bcf00867c5bea050a.js","./_expo/static/js/web/[id]-75a79ea3363a5ab5af65f909bf434297.js","./_expo/static/js/web/[id]-787bec81a79b70e494de024647c5de16.js","./_expo/static/js/web/[id]-8b78fec7d842c9f152d6e6035842ce57.js","./_expo/static/js/web/[id]-97c62113bc0ca06ae6858badaa984d06.js","./_expo/static/js/web/[id]-d806d7a862ab3f312874fc5cd1ce08e2.js","./_expo/static/js/web/[id]-e92b0125c54cea43c3ab24ae662532d3.js","./_expo/static/js/web/__common-3f19120b08a33c366ca55c12290346cc.js","./_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js","./_expo/static/js/web/_layout-1f60a0154f4836d01763e6e80f91339c.js","./_expo/static/js/web/_layout-a9ccef190c413426d423f6089e0ade05.js","./_expo/static/js/web/account-26fa8145d210f9f31a7bf3b560019232.js","./_expo/static/js/web/account-forgot-b0fe9058b083364206acf26c9483cbb4.js","./_expo/static/js/web/account-signin-c9c4731198f2b418cb3318211cb55307.js","./_expo/static/js/web/add-chooser-00ab4065efec905f27d6ccd3a85c1305.js","./_expo/static/js/web/all-grounds-cc6e0ca26f45c661435b9202cf980567.js","./_expo/static/js/web/checkin-ade361099a93d20f293edabebf9a8562.js","./_expo/static/js/web/club-pick-5d69c014b7f3065bfec8a9a62a0dfae2.js","./_expo/static/js/web/clubs-seen-b066291078ddd7e3c9de26a04c151d55.js","./_expo/static/js/web/compare-e89493d49d8fb046a451c9f40fc011a5.js","./_expo/static/js/web/competitions-pick-5adab90dd446829c2f135e025df1ce1c.js","./_expo/static/js/web/correct-ticket-dea75db358fbfd4b3de9cbdd741d80ed.js","./_expo/static/js/web/countries-4512adaa7b47cd97e4092c4e86917019.js","./_expo/static/js/web/doubleheader-a9bb7d5c76f6f7dc7b3ea9c36175c656.js","./_expo/static/js/web/feedback-45112032e097dccafe22d07f82ec4112.js","./_expo/static/js/web/grounds-fb51b5c887083ea1fb56bce6099cd253.js","./_expo/static/js/web/help-e0ba4de54a8062f114508091f377488f.js","./_expo/static/js/web/home-town-63779417fa8eea4d57df1d8120992636.js","./_expo/static/js/web/import-8a5e998f685475cf28e4becdbc15a0b8.js","./_expo/static/js/web/import-undo-39f6685a89bdcc135fa0ea25fc69a867.js","./_expo/static/js/web/index-489de1eac08513cbf64d8d6e92a22fc8.js","./_expo/static/js/web/index-682d4be7790af7246a0f0053d324dde7.js","./_expo/static/js/web/live-d0ab4127c0b109df9a58b164a739ffe8.js","./_expo/static/js/web/map-0fde8a3a6e1be1b10c7cbcd2c1a03b65.js","./_expo/static/js/web/map-40265618c086ae9457292cf02e17ec8f.js","./_expo/static/js/web/match-add-19c2ad87fba3f55d468c361301041d8c.js","./_expo/static/js/web/matchday-more-15ae74b76660cc6fd5159219f1d5c8e9.js","./_expo/static/js/web/maybe-960059b8adeccee23acb64710758f8a1.js","./_expo/static/js/web/my-xi-2bba6068cb716623f59d9506827cdfa5.js","./_expo/static/js/web/on-this-day-1af4093ac7a4ad7323141bc7ee645ba4.js","./_expo/static/js/web/passport-fbc7e9afe0047f83e4872aeb76d3b87a.js","./_expo/static/js/web/paywall-5e9a2df82019a15bd45476d26f6a57cf.js","./_expo/static/js/web/person-1d26364f714ed4459917c9210d57ab7d.js","./_expo/static/js/web/photos-0c0cbea2c75ddd83b194ea50df4bbbc1.js","./_expo/static/js/web/planner-78c52c6cbb035bc6fc9a8b8b510cc8a9.js","./_expo/static/js/web/puzzle-12685a0c4503fe14a53861627173471c.js","./_expo/static/js/web/ranking-829f8488a9e0a132e79eaebca237e112.js","./_expo/static/js/web/search-594b2077ea73bfad6ac093bb5a0cde24.js","./_expo/static/js/web/season-add-81459cbc1df8007dca459894e601a1a8.js","./_expo/static/js/web/settings-9a3b01c6009b93f03501f7523f9b7864.js","./_expo/static/js/web/share-ranking-e8d84e2f850030715248ba68ef36a60e.js","./_expo/static/js/web/share-ticket-b8f36768c92b9b4e6ddb6f0909c84398.js","./_expo/static/js/web/shared-trip-f39b9c4efc9326392d1efa5d2d8e34ed.js","./_expo/static/js/web/shirt-add-3599552b3af7f31de1b071f23c03518c.js","./_expo/static/js/web/shirts-dc8c7457107e45616c27e7844d009b97.js","./_expo/static/js/web/sources-f2784f7a5e7181f7f6a3ed93ffa2c36c.js","./_expo/static/js/web/tickets-0abb98dc08c1c80cd2ad8dca95e813a9.js","./_expo/static/js/web/tour-add-0d9a482d30c192185fce74a6c2930680.js","./_expo/static/js/web/trip-results-3db682cc8de6039f2a8c3a9acc355dc3.js","./_expo/static/js/web/trips-4526e375f191fe3edaa58928febac8c5.js","./_expo/static/js/web/trophies-99d3f4ae953ffd8d421da9fb68ba6266.js","./_expo/static/js/web/visit-add-d6ec03aa07978ddd8ba5a9648290713a.js","./_expo/static/js/web/visit-notes-83ba34c5c15833a8bdcfc85e71ab6b8d.js","./_expo/static/js/web/welcome-9fef7305ecad0805098656cd639beccf.js","./_expo/static/js/web/wrapped-f84944cb63318dcd3e7ec828ebf78788.js","./_expo/static/js/web/you-50e67ee5bb13a5c0aa9dc010d1cdb5b8.js","./sql-wasm-aa0b42c828ef.wasm"];
// One code file per language (filled in at build time, not in CHUNKS): only the fan's own is kept, named
// by ?lang= in this worker's URL (the page registers sw.js?lang=<its language>), so 23 languages do not
// put 22 unused files on every phone.
const LANG_CHUNKS = {"cs":"./_expo/static/js/web/cs-5981e23b07d4bfc77cff4947caacb2c9.js","da":"./_expo/static/js/web/da-9b814d01251a4495a6d301eb6ae6fa3b.js","de":"./_expo/static/js/web/de-419c17ec72ca962357fb27c463d935c4.js","el":"./_expo/static/js/web/el-7295773420a55a7bd9912ba332d1c945.js","es":"./_expo/static/js/web/es-e274ed5ec33923add70cbefcdc299e4d.js","fi":"./_expo/static/js/web/fi-ddebbb0b42c0a4fea9e5dd91962aabe6.js","fr":"./_expo/static/js/web/fr-62a12b1fde85ed67db13e478612537ac.js","hr":"./_expo/static/js/web/hr-a69c1a6ac4251d2783cd6b3b444075c0.js","hu":"./_expo/static/js/web/hu-eee76947d10b76ed16338bca9a02f165.js","id":"./_expo/static/js/web/id-83acde73953f23b867896e4a3fe33ad1.js","it":"./_expo/static/js/web/it-a439a47ae0f770379f1d7cdb1a2c9e17.js","ja":"./_expo/static/js/web/ja-2469c177cb98e0d0ac1d0446eb091a26.js","ko":"./_expo/static/js/web/ko-a0a6afc8ed281fc7c9134cf15a337a34.js","nb":"./_expo/static/js/web/nb-8e9866322ec17032cfdeef25cdef5d94.js","nl":"./_expo/static/js/web/nl-29f69bff37da74c00e697a915f8ac7ee.js","pl":"./_expo/static/js/web/pl-718569fe06dc99080f40c457384a4acd.js","pt":"./_expo/static/js/web/pt-362e9529cc6ca1b0c6cc9d54959a25af.js","pt-PT":"./_expo/static/js/web/pt-PT-e0f8e705ca02f8cfc4a50e13c0902ae9.js","ro":"./_expo/static/js/web/ro-a22ff37f010c9aafe2152bbfe29f7237.js","sr":"./_expo/static/js/web/sr-0821cfdf63f6e6ed5a4f80d9485297dd.js","sv":"./_expo/static/js/web/sv-db3859c4fd3653fb4378f72a3ef757db.js","tr":"./_expo/static/js/web/tr-078c82aa62beb57558313493151207c4.js","uk":"./_expo/static/js/web/uk-949f9f4cda68d2720872e9aab60628ce.js"};
const OWN_LANG = LANG_CHUNKS[new URL(self.location.href).searchParams.get('lang')];
// The versioned data files the first screen needs (filled in at build time): kept at install, so the
// next start reads them from here. The page usually fetched them moments ago, so this is mostly the
// browser's HTTP cache answering. Best-effort: a file that fails is simply fetched on first use.
const DATA = ["./data/web-snapshot.json?v=bce1e1af4526","./data/club-links.json?v=41c2e3e35f94","./data/club-names.json?v=525b59488efd","./data/club-crests.json?v=d4a078be9614","./data/team-grounds-openfootball.json?v=0b5e5d7fd791","./data/espn-venues.json?v=b48222ae72cd","./data/espn-season.json?v=189c580ff2fd","./data/team-grounds-de.json?v=933bcbbc46d2","./data/rbfa-season.json?v=d84429a5dbb9","./data/af-index.json?v=da320fafc3d0","./data/af-overlay.json?v=a0ecf2c3380d","./data/crest-local.json?v=ab3160a412ea","./data/crest-af.json?v=52216a954c23"];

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
