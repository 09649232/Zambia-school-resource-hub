const CACHE_NAME = "zambia-school-hub-v2";

const urlsToCache = [
    "./",
    "./index.html",
    "./grade.html",
    "./login.html",
    "./admin.html",
    "./about.html",

    "./css/style.css",
    "./css/admin.css",

    "./js/app.js",
    "./js/storage.js",
    "./js/theme.js",
    "./js/grades.js",
    "./js/admin.js",

    "./manifest.json",

    "./images/icon-192.png",
    "./images/icon-512.png"
];

// Install
self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))

    );

    self.skipWaiting();

});

// Activate
self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys().then(cacheNames => {

            return Promise.all(

                cacheNames.map(cache => {

                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }

                })

            );

        })

    );

    self.clients.claim();

});

// Fetch
self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
            .then(response => {

                return response || fetch(event.request);

            })

    );

});