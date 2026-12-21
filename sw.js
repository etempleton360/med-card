// Offline support for My Med Card.
// Bump the version when you change files so phones pick up the update.
const CACHE = "medcard-v24";
const ASSETS = [
  "./",
  "./index.html",
  "./qrcode.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./img/empty-meds.webp",
  "./img/i-allergy.webp",
  "./img/i-backup.webp",
  "./img/i-blood.webp",
  "./img/i-calendar.webp",
  "./img/i-heart.webp",
  "./img/i-ambulance.webp",
  "./img/i-chat.webp",
  "./img/i-qr.webp",
  "./img/i-clipboard.webp",
  "./img/i-notepad.webp",
  "./img/i-camera.webp",
  "./img/i-bottle.webp",
  "./img/i-flame.webp",
  "./img/i-download.webp",
  "./img/i-donor.webp",
  "./img/m-celebrate.webp",
  "./img/m-call.webp",
  "./img/m-camera.webp",
  "./img/m-point.webp",
  "./img/m-alert.webp",
  "./img/m-hug.webp",
  "./img/m-backup.webp",
  "./img/m-refill.webp",
  "./img/f-rx.webp",
  "./img/f-inj.webp",
  "./img/f-otc.webp",
  "./img/f-vit.webp",
  "./img/i-doctor.webp",
  "./img/i-pharmacy.webp",
  "./img/i-team.webp",
  "./img/i-lock.webp",
  "./img/i-moon.webp",
  "./img/i-phone.webp",
  "./img/i-pill.webp",
  "./img/i-printer.webp",
  "./img/i-share.webp",
  "./img/i-sun.webp",
  "./img/i-sunrise.webp",
  "./img/i-sunset.webp",
  "./img/m-clipboard.webp",
  "./img/m-sleep.webp",
  "./img/m-thumbs.webp",
  "./img/m-wave.webp",
  "./img/welcome.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network first (so updates show up), fall back to the saved copy when offline.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() =>
        caches.match(e.request).then((m) => m || caches.match("./index.html"))
      )
  );
});
