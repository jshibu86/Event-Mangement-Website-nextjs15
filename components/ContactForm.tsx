"use client";
import { useState } from "react";
import { db } from "@/lib/offline/db";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "queued" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const clientId = crypto.randomUUID();

    try {
      if (!navigator.onLine) throw new TypeError("offline");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": clientId,
        },
        body: JSON.stringify({ ...payload, clientId }),
      });
      if (!res.ok && res.status < 500) throw new Error("validation");
      if (!res.ok) throw new TypeError("server");
      setStatus("sent");
      form.reset();
    } catch (err) {
      if (err instanceof TypeError) {
        // network-level failure -> queue it
        await db.outbox.add({
          clientId,
          payload,
          status: "pending",
          attempts: 0,
          createdAt: Date.now(),
        });
        const reg = await navigator.serviceWorker?.ready;
        if (reg && "sync" in reg) {
          await (reg as any).sync.register("sync-outbox");
        }
        setStatus("queued");
        form.reset();
      } else {
        setStatus("error");
      }
    }
  }

  return (
    <form onSubmit={onSubmit}>
      {/* name, email, phone, message inputs */}
      <button type="submit">Send</button>
      {status === "sent" && <p>Thanks, your message was sent.</p>}
      {status === "queued" && (
        <p>
          You're offline. We saved your message and will send it automatically
          when you're back online.
        </p>
      )}
      {status === "error" && <p>Please check your details and try again.</p>}
    </form>
  );
}
