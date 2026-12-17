import type { SiteSettings } from "@/lib/types";

const NAMES: Record<keyof SiteSettings["social"], string> = {
  instagram: "Instagram", x: "X", youtube: "YouTube", tiktok: "TikTok", whatsapp: "Canal de WhatsApp", telegram: "Telegram", facebook: "Facebook",
};

export default function SocialLinks({ s, className = "" }: { s: SiteSettings; className?: string }) {
  const entries = (Object.keys(NAMES) as (keyof SiteSettings["social"])[]).filter((k) => s.social[k]);
  if (!entries.length) return null; // sin redes configuradas no se muestra nada al público
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map((k) => (
        <li key={k}><a href={s.social[k]} rel="noopener me" target="_blank" className="chip hover:border-ink hover:text-ink">{NAMES[k]}</a></li>
      ))}
    </ul>
  );
}
