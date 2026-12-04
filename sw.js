/* Minimal service worker — enables "Install app" on Android.
   Pass-through (no caching) so the app is always up to date. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { /* network as usual; handler must exist for installability */ });
