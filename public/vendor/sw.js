importScripts("/vendor/dexie.min.js");

const db = new Dexie("festiva-offline");
db.version(1).stores({ outbox: "++id, &clientId, status, createdAt" }); // must match Step 2

const SHELL_CACHE = "shell-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// Let pages (esp. the contact page) load when offline
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("/"))),
    );
  }
});

async function flushOutbox() {
  const items = await db.outbox
    .where("status")
    .equals("pending")
    .sortBy("createdAt");
  for (const item of items) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": item.clientId,
      },
      body: JSON.stringify({ ...item.payload, clientId: item.clientId }),
    });
    if (res.ok) {
      await db.outbox.delete(item.id);
    } else if (res.status >= 400 && res.status < 500) {
      await db.outbox.update(item.id, { status: "failed" });
    } else {
      throw new Error("server error"); // makes the browser retry the sync later
    }
  }
}

self.addEventListener("sync", (event) => {
  if (event.tag === "sync-outbox") {
    event.waitUntil(navigator.locks.request("outbox-flush", flushOutbox));
  }
});
