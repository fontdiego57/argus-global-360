import "server-only";
import { cache } from "react";
import { repo } from "./db";
import { DEFAULT_SETTINGS } from "@/config/site";
import type { SiteSettings } from "./types";

/** Configuración del sitio (memoizada por petición). */
export const getSettings = cache(async (): Promise<SiteSettings> => {
  try {
    return await repo().getSettings();
  } catch {
    return DEFAULT_SETTINGS;
  }
});

export const getCategories = cache(async () => (await repo().listCategories()).filter((c) => c.active));

const HEX = /^#[0-9a-fA-F]{6}$/;
export function sanitizeSettings(input: Partial<SiteSettings>, cur: SiteSettings): SiteSettings {
  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max).trim() : undefined);
  const url = (v: unknown) => {
    const s = str(v, 500);
    return s && /^https?:\/\//.test(s) ? s : s === "" ? "" : undefined;
  };
  const color = (v: unknown) => (typeof v === "string" && HEX.test(v) ? v : undefined);
  const social = { ...cur.social };
  for (const k of Object.keys(social) as (keyof SiteSettings["social"])[]) {
    const v = url((input.social as Record<string, unknown> | undefined)?.[k]);
    if (v !== undefined) social[k] = v;
  }
  return {
    siteName: str(input.siteName, 60) || cur.siteName,
    tagline: str(input.tagline) ?? cur.tagline,
    logoText: str(input.logoText, 40) || cur.logoText,
    logoUrl: url(input.logoUrl) ?? cur.logoUrl,
    colorBrand: color(input.colorBrand) || cur.colorBrand,
    colorAlert: color(input.colorAlert) || cur.colorAlert,
    colorInk: color(input.colorInk) || cur.colorInk,
    contactEmail: str(input.contactEmail, 120) || cur.contactEmail,
    social,
    showDemoContent: typeof input.showDemoContent === "boolean" ? input.showDemoContent : cur.showDemoContent,
    adsEnabled: typeof input.adsEnabled === "boolean" ? input.adsEnabled : cur.adsEnabled,
    defaultHashtags: Array.isArray(input.defaultHashtags)
      ? input.defaultHashtags.map((h) => String(h).trim()).filter(Boolean).map((h) => (h.startsWith("#") ? h : "#" + h)).slice(0, 20)
      : cur.defaultHashtags,
  };
}
export { DEFAULT_SETTINGS };
