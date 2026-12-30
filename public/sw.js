/* Wild Nature Guide service worker.
   HTML pages: network-first. Static assets and icons: cache-first.
   Cross-origin APIs (GBIF, IUCN, Wikimedia, and similar): network-only.
   Species photos may be cached. Audio, video, Range requests, and /sounds/
   URLs must never be intercepted: iOS AVPlayer needs native byte-range streaming. */

const VERSION = "wng-v6";
const PAGE_CACHE = VERSION + "-pages";
const ASSET_CACHE = VERSION + "-assets";
const IMG_CACHE = "wng-img-v2";
const IMG_CAP = 400;
const PHOTO_HOSTS = new Set([
  "inaturalist-open-data.s3.amazonaws.com",
  "static.inaturalist.org",
  "upload.wikimedia.org",
]);
const PRECACHE = [
  "./",
  "./manifest.webmanifest",
  "./icons/icon-bluebell-192.png",
  "./icons/icon-bluebell-512.png",
  "./icons/icon-bluebell-maskable-512.png",
  "./icons/apple-touch-icon-bluebell.png",
  "./logo-bluebell-photo.webp",
];
const AUDIO_EXT = /\.(?:mp3|m4a|wav|aac|ogg|oga|opus|webm|mp4|m4v|mov)(?:$|\?)/i;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(ASSET_CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== PAGE_CACHE && key !== ASSET_CACHE && key !== IMG_CACHE).map((key) => caches.delete(key))),
    ).then(() => self.clients.claim()),
  );
});

function isHTMLRequest(request) {
  if (request.mode === "navigate") return true;
  const accept = request.headers.get("accept") || "";
  return accept.includes("text/html");
}

function isStaticAsset(url) {
  return /\.(?:css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|webmanifest|json|xml|txt|map)$/i.test(url.pathname)
    || url.pathname.includes("/_astro/")
    || url.pathname.includes("/pagefind/")
    || url.pathname.includes("/icons/");
}

async function networkFirst(request) {
  const cache = await caches.open(PAGE_CACHE);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) cache.put(request, fresh.clone());
    return fresh;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    const fallback = await caches.match("./");
    if (fallback) return fallback;
    throw err;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const fresh = await fetch(request);
  if (fresh && fresh.ok) cache.put(request, fresh.clone());
  return fresh;
}

function isMediaOrRangeRequest(request, url) {
  if (request.headers.has("range")) return true;
  if (request.destination === "audio" || request.destination === "video") return true;
  if (url.pathname.includes("/sounds/")) return true;
  if (AUDIO_EXT.test(url.pathname)) return true;
  return false;
}

function isSpeciesImage(request, url) {
  if (isMediaOrRangeRequest(request, url)) return false;
  if (request.destination !== "image") return false;
  if (url.pathname.includes("/sounds/")) return false;
  if (url.origin === self.location.origin && url.pathname.includes("/images/natures-hub/")) return true;
  return PHOTO_HOSTS.has(url.hostname);
}

async function trimImageCache(cache) {
  const keys = await cache.keys();
  const extra = keys.length - IMG_CAP;
  if (extra <= 0) return;
  await Promise.all(keys.slice(0, extra).map((key) => cache.delete(key)));
}

async function cacheFirstImage(request) {
  const cache = await caches.open(IMG_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const fresh = await fetch(request);
  if (fresh && (fresh.ok || fresh.type === "opaque")) {
    await cache.put(request, fresh.clone());
    await trimImageCache(cache);
  }
  return fresh;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Leave media, Range, and iNaturalist /sounds/ traffic to the browser.
  if (isMediaOrRangeRequest(request, url)) return;

  if (isSpeciesImage(request, url)) {
    event.respondWith(cacheFirstImage(request));
    return;
  }
  // Live species data and other third-party APIs must never be served stale.
  if (url.origin !== self.location.origin) return;

  if (isHTMLRequest(request)) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(cacheFirst(request));
  }
});
