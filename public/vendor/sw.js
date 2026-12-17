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
    if (!item.url) {
      await db.outbox.delete(item.id);
      continue;
    }
    const res = await fetch(item.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ ...item.payload, client_id: item.clientId }),
    });
    if (res.ok) {
      await db.outbox.delete(item.id);
    } else if (res.status === 429 || res.status >= 500) {
      throw new Error("retry later"); // browser retries the sync with backoff
    } else {
      await db.outbox.update(item.id, { status: "failed" });
    }
  }
}

self.addEventListener("sync", (event) => {
  if (event.tag === "sync-outbox") {
    const run = () =>
      "locks" in navigator
        ? navigator.locks.request("outbox-flush", flushOutbox)
        : flushOutbox();
    event.waitUntil(run());
  }
});

self.addEventListener("sync", (event) => {
  if (event.tag === "sync-outbox") {
    event.waitUntil(navigator.locks.request("outbox-flush", flushOutbox));
  }
});
