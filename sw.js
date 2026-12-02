// Groundhop web app: works in the stadium without signal. The page itself is fetched fresh when
// online (so a new version shows up) and falls back to the cached copy offline. The bundle (hashed
// names) and fonts are cached on first use. 20261202155405 is replaced at build time.
const CACHE = 'groundhop-20261202155405';
// Match data files whose URL names their content (data/<name>.json?v=<hash>, src/data/files.web.ts):
// the same URL is always the same bytes, so they are served straight from here without asking the
// network, and kept across deploys -- a new build only downloads the files that really changed.
// Not versioned by build (not "groundhop-..."), so activate below leaves it alone.
const DATA_CACHE = 'gh-data-v1';
// How long the page itself may take from the network before the kept copy is shown instead.
const NAVIGATE_TIMEOUT_MS = 4000;
// Every screen's code chunk, filled in at build time, so a screen never opened before still opens offline.
const CHUNKS = ["./_expo/static/js/web/+not-found-6742a6e0c6c603ebe22d2185dc356df1.js","./_expo/static/js/web/[code]-d8024b035c0ce80844accc22eb605559.js","./_expo/static/js/web/[doc]-ffd290cb30ae4b0ffabeb92e6768475f.js","./_expo/static/js/web/[id]-159b18661b8bb54c4d0d661cecda8aa7.js","./_expo/static/js/web/[id]-5878109c8978b2415c064f5b289a84e0.js","./_expo/static/js/web/[id]-5c73816573ab58c9e24dd7b968ef2689.js","./_expo/static/js/web/[id]-5fb6e0ddfce0485979e35a03bc86a8ae.js","./_expo/static/js/web/[id]-702d110d01768f5bcf00867c5bea050a.js","./_expo/static/js/web/[id]-90dd5ec46e6e3045dde5bad876aa5e65.js","./_expo/static/js/web/[id]-e92b0125c54cea43c3ab24ae662532d3.js","./_expo/static/js/web/[id]-f20c82f7134913e2433dc08173929398.js","./_expo/static/js/web/__common-c3d292ad90872fd7990a8b4f33bd20fb.js","./_expo/static/js/web/__expo-metro-runtime-ed4c1cfa6193d76fc294130e42bd1916.js","./_expo/static/js/web/_layout-1f60a0154f4836d01763e6e80f91339c.js","./_expo/static/js/web/_layout-a9ccef190c413426d423f6089e0ade05.js","./_expo/static/js/web/account-26fa8145d210f9f31a7bf3b560019232.js","./_expo/static/js/web/account-forgot-b0fe9058b083364206acf26c9483cbb4.js","./_expo/static/js/web/account-signin-c9c4731198f2b418cb3318211cb55307.js","./_expo/static/js/web/add-chooser-00ab4065efec905f27d6ccd3a85c1305.js","./_expo/static/js/web/all-grounds-cc6e0ca26f45c661435b9202cf980567.js","./_expo/static/js/web/checkin-129c4ab900a47d4e7a0730b5c7328873.js","./_expo/static/js/web/club-pick-db3d9b3dda68bc1fc78894d397eaef82.js","./_expo/static/js/web/clubs-seen-27c66f95734f6d5c4f4bdae03cf26c03.js","./_expo/static/js/web/compare-18eadd5be89e70062a5d4b6ec802ccc1.js","./_expo/static/js/web/competitions-pick-5adab90dd446829c2f135e025df1ce1c.js","./_expo/static/js/web/correct-ticket-486074a4ce9c0b73e8e5a2af1393648d.js","./_expo/static/js/web/countries-9859787c851a30eff16653cf1e7c3adf.js","./_expo/static/js/web/doubleheader-f6e71bc7f9cd8d72756e5bd12970b68e.js","./_expo/static/js/web/feedback-05029d19c917d62a757f75ba457cca19.js","./_expo/static/js/web/grounds-fb51b5c887083ea1fb56bce6099cd253.js","./_expo/static/js/web/help-7ffbf2386c27d84dae9693ae8896284c.js","./_expo/static/js/web/home-town-607604c3f5981c08e064da83cd6cab4b.js","./_expo/static/js/web/import-8933adc168d0ff743f1253bf2973027d.js","./_expo/static/js/web/import-undo-00a3bc82dcbd2df5640c2b37e5757db6.js","./_expo/static/js/web/index-4bf118bc6095377e3dc43156320d9f8b.js","./_expo/static/js/web/index-682d4be7790af7246a0f0053d324dde7.js","./_expo/static/js/web/live-d0ab4127c0b109df9a58b164a739ffe8.js","./_expo/static/js/web/map-4485aee12e5d464f15bccc09609b0c30.js","./_expo/static/js/web/map-71c3a32af8d6a8b9656a3a353e9a3b72.js","./_expo/static/js/web/match-add-082c682857b73dd11085a323e2aab152.js","./_expo/static/js/web/matchday-more-cb0fe3322d883477f5f551daacfbbd9b.js","./_expo/static/js/web/maybe-960059b8adeccee23acb64710758f8a1.js","./_expo/static/js/web/my-xi-e943732c23ab5bade27878402fd29aba.js","./_expo/static/js/web/on-this-day-af116256ce40edde3e09d4b84755e043.js","./_expo/static/js/web/passport-815d27874a23d16c155947855843343f.js","./_expo/static/js/web/paywall-83cc6fe96ea3850ef17c54f70ecadad1.js","./_expo/static/js/web/person-1d26364f714ed4459917c9210d57ab7d.js","./_expo/static/js/web/photos-2bfdfc84258d2aa2fa9b77d323b5a922.js","./_expo/static/js/web/planner-0d4f4ad77e5d509b8709074786eedbfc.js","./_expo/static/js/web/puzzle-b7f76b628e44db60c80608a06e0417da.js","./_expo/static/js/web/ranking-847d6e0ed8f17b4192d22b7967922283.js","./_expo/static/js/web/search-594b2077ea73bfad6ac093bb5a0cde24.js","./_expo/static/js/web/season-add-1525f0effc4cbb7891860e8e3614d6e4.js","./_expo/static/js/web/settings-ec0377de3ae58f24014bddcf0dc5a585.js","./_expo/static/js/web/share-ranking-f5b47f1c278be218274c69e430f2cfbf.js","./_expo/static/js/web/share-ticket-b74e60e3c7edc4c80c7786bd246a6794.js","./_expo/static/js/web/shared-trip-fbb26e341adbefb708ea008ad8ee0313.js","./_expo/static/js/web/shirt-add-9e3277ac949aedab2c92bca10e862ee3.js","./_expo/static/js/web/shirts-01f10dc635372ac4d26c465a93d0fa02.js","./_expo/static/js/web/sources-22d6d7fc1b2391aea5b79ab6cc07b91f.js","./_expo/static/js/web/tickets-0abb98dc08c1c80cd2ad8dca95e813a9.js","./_expo/static/js/web/tour-add-bdd22e6d52afecf8a0e4e611c9d9c1b2.js","./_expo/static/js/web/trip-results-f75e09d31bd26569e05db353d0b32440.js","./_expo/static/js/web/trips-96b4d709dd278b883bfe13bd9000be1c.js","./_expo/static/js/web/trophies-99d3f4ae953ffd8d421da9fb68ba6266.js","./_expo/static/js/web/visit-add-16ba4ea6897ca71cdced56c34b36d720.js","./_expo/static/js/web/visit-notes-8f0628dde2eb34f508a7fc9e19831e42.js","./_expo/static/js/web/welcome-289a791cd2c71abbdfc7f623de40f4d0.js","./_expo/static/js/web/wrapped-2cda369c90628412d28967d39df0790a.js","./_expo/static/js/web/you-50e67ee5bb13a5c0aa9dc010d1cdb5b8.js","./sql-wasm-aa0b42c828ef.wasm"];
// One code file per language (filled in at build time, not in CHUNKS): only the fan's own is kept, named
// by ?lang= in this worker's URL (the page registers sw.js?lang=<its language>), so 23 languages do not
// put 22 unused files on every phone.
const LANG_CHUNKS = {"cs":"./_expo/static/js/web/cs-5981e23b07d4bfc77cff4947caacb2c9.js","da":"./_expo/static/js/web/da-9b814d01251a4495a6d301eb6ae6fa3b.js","de":"./_expo/static/js/web/de-d62249096da2752255228ca2f1ec18dc.js","el":"./_expo/static/js/web/el-7295773420a55a7bd9912ba332d1c945.js","es":"./_expo/static/js/web/es-e274ed5ec33923add70cbefcdc299e4d.js","fi":"./_expo/static/js/web/fi-ddebbb0b42c0a4fea9e5dd91962aabe6.js","fr":"./_expo/static/js/web/fr-62a12b1fde85ed67db13e478612537ac.js","hr":"./_expo/static/js/web/hr-a69c1a6ac4251d2783cd6b3b444075c0.js","hu":"./_expo/static/js/web/hu-eee76947d10b76ed16338bca9a02f165.js","id":"./_expo/static/js/web/id-83acde73953f23b867896e4a3fe33ad1.js","it":"./_expo/static/js/web/it-a439a47ae0f770379f1d7cdb1a2c9e17.js","ja":"./_expo/static/js/web/ja-2469c177cb98e0d0ac1d0446eb091a26.js","ko":"./_expo/static/js/web/ko-a0a6afc8ed281fc7c9134cf15a337a34.js","nb":"./_expo/static/js/web/nb-8e9866322ec17032cfdeef25cdef5d94.js","nl":"./_expo/static/js/web/nl-9dccd06270626ff0228dff71601d8bc7.js","pl":"./_expo/static/js/web/pl-718569fe06dc99080f40c457384a4acd.js","pt":"./_expo/static/js/web/pt-362e9529cc6ca1b0c6cc9d54959a25af.js","pt-PT":"./_expo/static/js/web/pt-PT-e0f8e705ca02f8cfc4a50e13c0902ae9.js","ro":"./_expo/static/js/web/ro-a22ff37f010c9aafe2152bbfe29f7237.js","sr":"./_expo/static/js/web/sr-0821cfdf63f6e6ed5a4f80d9485297dd.js","sv":"./_expo/static/js/web/sv-db3859c4fd3653fb4378f72a3ef757db.js","tr":"./_expo/static/js/web/tr-078c82aa62beb57558313493151207c4.js","uk":"./_expo/static/js/web/uk-949f9f4cda68d2720872e9aab60628ce.js"};
const OWN_LANG = LANG_CHUNKS[new URL(self.location.href).searchParams.get('lang')];
// The versioned data files the first screen needs (filled in at build time): kept at install, so the
// next start reads them from here. The page usually fetched them moments ago, so this is mostly the
// browser's HTTP cache answering. Best-effort: a file that fails is simply fetched on first use.
const DATA = ["./data/web-snapshot.json?v=bce1e1af4526","./data/club-links.json?v=41c2e3e35f94","./data/club-names.json?v=525b59488efd","./data/club-crests.json?v=d4a078be9614","./data/team-grounds-openfootball.json?v=0b5e5d7fd791","./data/espn-venues.json?v=849b647f1130","./data/espn-season.json?v=114bf42a7803","./data/team-grounds-de.json?v=933bcbbc46d2","./data/rbfa-season.json?v=d84429a5dbb9","./data/af-index.json?v=da320fafc3d0","./data/af-overlay.json?v=a0ecf2c3380d","./data/crest-local.json?v=ab3160a412ea","./data/crest-af.json?v=52216a954c23"];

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
