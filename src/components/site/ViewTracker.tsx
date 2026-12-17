"use client";
import { useEffect } from "react";

/** Registra una lectura (una por sesión de navegador y nota). Sin cookies. */
export default function ViewTracker({ id }: { id: string }) {
  useEffect(() => {
    const k = `v:${id}`;
    try {
      if (sessionStorage.getItem(k)) return;
      sessionStorage.setItem(k, "1");
    } catch { /* modo privado */ }
    const t = setTimeout(() => {
      fetch("/api/views", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }), keepalive: true }).catch(() => {});
    }, 4000); // cuenta solo si el lector permanece al menos 4 s
    return () => clearTimeout(t);
  }, [id]);
  return null;
}
