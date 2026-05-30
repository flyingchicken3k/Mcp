const CACHE_NAME = 'mcp-v1';

self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
    // Überlässt das Laden komplett dem Netzwerk, um Google-Schnittstellen nicht zu stören
    return;
});