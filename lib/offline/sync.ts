import { db } from "./db";

async function flushInner() {
  const items = await db.outbox
    .where("status")
    .equals("pending")
    .sortBy("createdAt");

  for (const item of items) {
    if (!item.url) {
      await db.outbox.delete(item.id!);
      continue;
    }
    try {
      const res = await fetch(item.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...item.payload, client_id: item.clientId }),
      });

      if (res.ok) {
        await db.outbox.delete(item.id!);
      } else if (res.status === 429 || res.status >= 500) {
        break; // try again later
      } else {
        await db.outbox.update(item.id!, { status: "failed" }); // 4xx: retrying won't help
      }
    } catch {
      break; // still offline
    }
  }
}

export async function flushOutbox() {
  if ("locks" in navigator) {
    await navigator.locks.request("outbox-flush", flushInner);
  } else {
    await flushInner();
  }
}
