import type { Metadata, Viewport } from "next";
import "@fontsource-variable/source-serif-4";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import ThemeVars, { ThemeScript } from "@/components/ThemeVars";
import { getSettings } from "@/lib/settings";
import { SITE_URL } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.siteName} — ${s.tagline}`, template: `%s · ${s.siteName}` },
    description: "Medio digital independiente con perspectiva mexicana: geopolítica, actualidad internacional, política, economía, seguridad y tecnología.",
    applicationName: s.siteName,
    alternates: { canonical: "/", types: { "application/rss+xml": `${SITE_URL}/feed.xml` } },
    openGraph: { type: "website", locale: "es_MX", siteName: s.siteName, images: [{ url: "/og", width: 1200, height: 630, alt: s.siteName }] },
    twitter: { card: "summary_large_image", images: ["/og"] },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FAF9F6" }, { media: "(prefers-color-scheme: dark)", color: "#0A0D12" }],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <ThemeVars s={s} />
        {plausible && <script defer data-domain={plausible} src="https://plausible.io/js/script.js" />}
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
