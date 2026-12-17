import type { Article, SiteSettings } from "./types";
import { SITE_URL } from "@/config/site";
import { categoryName } from "./social";
import { excerpt } from "./text";

/** Datos estructurados schema.org NewsArticle / AnalysisNewsArticle. */
export function newsArticleJsonLd(a: Article, s: SiteSettings) {
  const url = `${SITE_URL}/noticia/${a.slug}`;
  const image = a.heroImage?.url ? [a.heroImage.url] : [`${SITE_URL}/api/social/${a.id}/post`];
  return [
    {
      "@context": "https://schema.org",
      "@type": a.kind === "analisis" ? "AnalysisNewsArticle" : a.kind === "explicador" ? "BackgroundNewsArticle" : "NewsArticle",
      headline: a.title.slice(0, 110),
      description: a.seoDescription || a.subtitle || excerpt(a.summary.join(" "), 160),
      image,
      datePublished: a.publishedAt,
      dateModified: a.updatedAt,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      inLanguage: "es-MX",
      articleSection: categoryName(a.category),
      keywords: a.tags.join(", "),
      author: [{ "@type": a.authorName.match(/redacci|mesa|unidad|equipo|corresponsal/i) ? "Organization" : "Person", name: a.authorName }],
      publisher: { "@type": "NewsMediaOrganization", name: s.siteName, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` } },
      isAccessibleForFree: true,
      ...(a.corrections.length ? { correction: a.corrections.map((c) => ({ "@type": "CorrectionComment", text: c.text, datePublished: c.at })) } : {}),
      citation: a.sources.map((src) => ({ "@type": "CreativeWork", name: src.name, url: src.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Portada", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: categoryName(a.category), item: `${SITE_URL}/seccion/${a.category}` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
  ];
}

export function JsonLd({ data }: { data: unknown }) {
  // Escapa "<" para impedir el cierre prematuro de la etiqueta script.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
