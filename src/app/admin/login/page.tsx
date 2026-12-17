import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import Logo from "@/components/site/Logo";
import { getSettings } from "@/lib/settings";
import { isSupabase } from "@/lib/env";

export const metadata: Metadata = { title: "Acceso a redacción", robots: { index: false } };

export default async function LoginPage() {
  const s = await getSettings();
  const devHint = !isSupabase() && process.env.NODE_ENV !== "production" && !process.env.ADMIN_PASSWORD;
  return (
    <main className="flex min-h-screen items-center justify-center bg-paper p-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center"><Logo s={s} /></div>
        <div className="border-t-4 border-ink bg-surface p-6 ring-1 ring-line">
          <h1 className="headline text-2xl">Acceso a redacción</h1>
          <p className="meta mb-5 mt-1">Panel privado del equipo editorial.</p>
          <Suspense><LoginForm /></Suspense>
          {devHint && (
            <p className="mt-5 border-l-2 border-gold pl-3 font-sans text-xs text-muted">
              Modo desarrollo: usuario <code>admin@argus360.local</code> / contraseña <code>argus-demo-2026</code>. En producción defina ADMIN_EMAIL y ADMIN_PASSWORD.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
