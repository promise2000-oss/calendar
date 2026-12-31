const CACHE = "daymark-shell-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add("/offline.html")).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// The app's authenticated data is not cached. Only show a branded offline page for failed navigations.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).catch(async () => (
    await caches.match("/offline.html") ||
    new Response("DAYMARK needs an internet connection.", { status: 503, headers: { "Content-Type": "text/plain" } })
  )));
});

// This is ready for server-originated Web Push once a push subscription and delivery service are configured.
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch { data = { body: event.data?.text() || "" }; }

  event.waitUntil(self.registration.showNotification(data.title || "DAYMARK reminder", {
    body: data.body || "You have something planned.",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: data.tag || "daymark-reminder",
    renotify: true,
    requireInteraction: true,
    data: { url: data.url || "/app/alarms" },
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "/app/alarms", self.location.origin).href;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    for (const client of clients) {
      if ("focus" in client) { client.navigate(target); return client.focus(); }
    }
    return self.clients.openWindow(target);
  }));
});
