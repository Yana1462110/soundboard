const CACHE_NAME = "soundboard-v6";

const FILES_TO_CACHE = [
"./",
"./index.html",
"./style.css",
"./script.js",
"./manifest.json",
"./boos.mp3",
"./bird.mp3",
"./slaapwel.mp3",
"./confetti.mp3",
"./kachow.mp3",
"./fietsen.mp3",
"./love you.mp3"
];

self.addEventListener("install", event => {
event.waitUntil(
caches.open(CACHE_NAME).then(cache => {
return cache.addAll(FILES_TO_CACHE);
}).then(() => self.skipWaiting())
);
});

self.addEventListener("activate", event => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(keys
.filter(key => key !== CACHE_NAME)
.map(key => caches.delete(key)))
).then(() => self.clients.claim())
);
});

self.addEventListener("fetch", event => {
if (event.request.method !== "GET") return;

const url = new URL(event.request.url);
const isAppFile = ["/index.html", "/style.css", "/script.js"].some(path =>
url.pathname.endsWith(path)
);

if (event.request.mode === "navigate" || isAppFile) {
event.respondWith(
fetch(event.request)
.then(response => {
if (response.ok) {
const copy = response.clone();
caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
}
return response;
})
.catch(() => caches.match(event.request).then(response =>
response || caches.match("./index.html")
))
);
return;
}

event.respondWith(
caches.match(event.request).then(response =>
response || fetch(event.request)
)
);
});
