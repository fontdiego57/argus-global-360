import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { ROLE_LABEL } from "@/lib/workflow";
import { isSupabase } from "@/lib/env";
import AdminNav from "@/components/admin/AdminNav";
import LogoutButton from "@/components/admin/LogoutButton";
import ThemeToggle from "@/components/site/ThemeToggle";
import { BrandMark } from "@/components/site/Logo";

export const metadata: Metadata = { title: "Panel", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  const s = await getSettings();
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="flex h-12 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2 font-serif text-lg font-bold"><BrandMark className="h-5 w-5" />{s.siteName} <span className="font-sans text-xs font-normal text-muted">· Redacción</span></Link>
          <div className="flex items-center gap-4 font-sans text-xs">
            {!isSupabase() && <span className="hidden rounded-sm bg-gold/15 px-2 py-0.5 font-semibold text-gold sm:inline">Almacén local</span>}
            <Link href="/" target="_blank" className="meta hover:text-ink">Ver sitio ↗</Link>
            <ThemeToggle className="meta hover:text-ink" />
            <span className="hidden text-muted md:inline">{user.name} · {ROLE_LABEL[user.role]}</span>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="lg:grid lg:grid-cols-[13rem_1fr]">
        <aside className="border-b border-line bg-surface p-2 lg:sticky lg:top-12 lg:h-[calc(100vh-3rem)] lg:border-b-0 lg:border-r lg:p-3"><AdminNav role={user.role} /></aside>
        <div className="min-w-0 p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
}
