// Minimal Service Worker for Sale KPI PWA
// No hard caching so Supabase Realtime & live data are never stale.

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Always fetch from network directly
  event.respondWith(fetch(event.request));
});
