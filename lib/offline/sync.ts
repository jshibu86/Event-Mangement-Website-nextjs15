import { db } from "./db";

async function flushInner() {
  const items = await db.outbox
    .where("status")
    .equals("pending")
    .sortBy("createdAt");

  for (const item of items) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": item.clientId,
        },
        body: JSON.stringify({ ...item.payload, clientId: item.clientId }),
      });

      if (res.ok) {
        await db.outbox.delete(item.id!);
      } else if (res.status >= 400 && res.status < 500) {
        // validation error etc. - retrying won't help
        await db.outbox.update(item.id!, { status: "failed" });
      } else {
        break; // 5xx: stop, retry later
      }
    } catch {
      break; // still offline
    }
  }
}

export async function flushOutbox() {
  // Web Locks prevents the page and the SW from flushing at the same time
  if ("locks" in navigator) {
    await navigator.locks.request("outbox-flush", flushInner);
  } else {
    await flushInner();
  }
}
