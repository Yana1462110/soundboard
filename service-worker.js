const CACHE_NAME = "soundboard-v3";

const FILES_TO_CACHE = [
"./",
"./index.html",
"./style.css",
"./script.js",
"./manifest.json",
"./boos.mp3",
"./bird.mp3",
"./slaapwel.mp3",
"./confetti.mp3"
];

self.addEventListener("install", event => {
event.waitUntil(
    caches.open(CACHE_NAME)
        .then(cache => cache.addAll(FILES_TO_CACHE))
        .then(() => self.skipWaiting())
);
});

self.addEventListener("activate", event => {
event.waitUntil(
    caches.keys()
        .then(cacheNames => Promise.all(
            cacheNames
                .filter(cacheName => cacheName !== CACHE_NAME)
                .map(cacheName => caches.delete(cacheName))
        ))
        .then(() => self.clients.claim())
);
});

self.addEventListener("fetch", event => {
event.respondWith(
    caches.open(CACHE_NAME).then(cache =>
        cache.match(event.request).then(response => response || fetch(event.request))
    )
);
});
