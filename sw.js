const CACHE_NAME = "kasir-cetak-v1.0.38";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./fontawesome/css/all.min.css",
  "./fontawesome/webfonts/fa-brands-400.woff2",
  "./fontawesome/webfonts/fa-regular-400.woff2",
  "./fontawesome/webfonts/fa-solid-900.woff2",
  "./fontawesome/webfonts/fa-v4compatibility.woff2",
  "./script.js",
  "./manifest.json",
  "./og-pw-kasir-cetak.png",
  "./icons/icon-48.png",
  "./icons/icon-96.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// Memasang Service Worker dan menyimpan file aplikasi
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

  //self.skipWaiting();
});

// Mengaktifkan Service Worker dan membersihkan cache versi lama
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    })
  );

  self.clients.claim();
});

// Mengambil file terbaru dari jaringan, cache sebagai cadangan
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  
  const url = new URL(event.request.url);
  
  if (url.origin !== self.location.origin) return;
  
  event.respondWith(
    (async () => {
      try {
        const response = await fetch(
          new Request(event.request, {
            cache: "no-store"
          })
        );
        
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, response.clone());
        }
        
        return response;
        
      } catch (error) {
        const cachedResponse = await caches.match(event.request);
        
        if (cachedResponse) {
          return cachedResponse;
        }
        
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
        
        throw error;
      }
    })()
  );
});

// ===================================
// PERINTAH AKTIVASI PEMBARUAN
// ===================================

self.addEventListener("message", event => {
  
  // Perintah aktivasi pembaruan
  if (event.data === "AKTIFKAN_PEMBARUAN") {
    
    self.skipWaiting();
    
  }
  
  // Permintaan informasi versi aktif
  if (event.data === "AMBIL_VERSI") {
    
    event.ports[0]?.postMessage(CACHE_NAME);
    
  }
  
});