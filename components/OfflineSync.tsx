"use client";
import { useEffect } from "react";
import { flushOutbox } from "@/lib/offline/sync";

export default function OfflineSync() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }
    flushOutbox(); // on page load
    window.addEventListener("online", flushOutbox); // fallback for Safari/Firefox
    return () => window.removeEventListener("online", flushOutbox);
  }, []);
  return null;
}
