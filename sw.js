/* Kitty Corner service worker.
   Precache the app shell so it opens instantly and works offline once installed.
   Bump CACHE when files change so the new version replaces the old on next launch. */
const CACHE = "kitty-corner-v1";
// breed -> pose count
const BREEDS = { tabby: 3, tuxedo: 3, gray: 3, cream: 3, calico: 3, orange: 3, black: 3, white: 3, tortie: 3, siamese: 3, russianblue: 3, bengal: 3, persian: 3, mainecoon: 3, ragdoll: 3, luna: 3 };
const IMGS = ["./cats/sleeping.png"];
for (const b in BREEDS) for (let i = 0; i < BREEDS[b]; i++) IMGS.push(`./cats/${b}-${i}.png`);
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./cats.js",
  "./data.js",
  "./meals.js",
  "./config.js",
  "./manifest.webmanifest",
].concat(IMGS);

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return; // never cache sync POSTs
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // let cross-origin (sync API) pass through
  // Network-first for the app files so updates land, falling back to cache offline.
  // Code files (js/css/manifest) bypass the HTTP cache so a new deploy shows up right
  // away instead of waiting out a stale cached copy.
  const isCode = /\.(js|css|webmanifest)$/.test(url.pathname);
  const request = isCode ? new Request(req, { cache: "reload" }) : req;
  e.respondWith(
    fetch(request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
