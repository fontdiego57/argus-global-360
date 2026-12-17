import type { Article } from "./types";
import type { MapItem } from "@/components/site/WorldMap";
import { categoryName } from "./social";

export const toMapItems = (list: Article[]): MapItem[] =>
  list.map((a) => ({
    slug: a.slug, title: a.title, category: a.category, categoryName: categoryName(a.category), publishedAt: a.publishedAt,
    countries: a.countries, kind: a.kind, isDemo: a.isDemo, event: a.mapEvent,
  }));
