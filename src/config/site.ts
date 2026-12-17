import type { SiteSettings } from "@/lib/types";

/**
 * Valores por defecto de identidad. Todo puede sobrescribirse desde
 * Panel → Configuración (se guarda en la tabla `settings`).
 * Para un cambio permanente en código, edite este archivo.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || "Argus Global 360",
  tagline: "Geopolítica y actualidad con visión 360° desde México",
  logoText: "ARGUS GLOBAL 360",
  logoUrl: "",
  colorBrand: "#0C1C38",
  colorAlert: "#C8102E",
  colorInk: "#060A14",
  contactEmail: "redaccion@example.com",
  social: {
    instagram: "",
    x: "",
    youtube: "",
    tiktok: "",
    whatsapp: "",
    telegram: "",
    facebook: "",
  },
  showDemoContent: false,
  adsEnabled: false,
  defaultHashtags: ["#ArgusGlobal360", "#Geopolitica", "#Noticias", "#Mexico"],
};

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_LOCALE = "es-MX";
export const SITE_TZ = "America/Mexico_City";
