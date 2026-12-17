// GDACS: alertas de desastres (ONU / Comisión Europea). Feed RSS público.
import { fetchText, xmlItems, xmlTag } from "./http";
import { countryFromText } from "../geo/geocode";
import { plainText, safeUrl } from "../text";
import type { DraftEvent } from "./index";
import type { Severity } from "../types";

const URL_FEED = "https://www.gdacs.org/xml/rss.xml";

const TYPES: Record<string, string> = {
  EQ: "Terremoto",
  TC: "Ciclón tropical",
  FL: "Inundación",
  VO: "Erupción volcánica",
  DR: "Sequía",
  WF: "Incendio forestal",
  TS: "Tsunami",
};

export async function fetchGdacs(): Promise<DraftEvent[]> {
  const xml = await fetchText(URL_FEED);
  const out: DraftEvent[] = [];
  for (const item of xmlItems(xml)) {
    const type = (xmlTag(item, "gdacs:eventtype") ?? "").toUpperCase();
    const alert = (xmlTag(item, "gdacs:alertlevel") ?? "").toLowerCase();
    const lat = Number(xmlTag(item, "geo:lat"));
    const lon = Number(xmlTag(item, "geo:long"));
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    // Alertas verdes (impacto bajo) solo para ciclones y volcanes; sismos verdes ya los cubre USGS.
    if (alert === "green" && type !== "TC" && type !== "VO") continue;
    const iscurrent = (xmlTag(item, "gdacs:iscurrent") ?? "true").toLowerCase();
    if (iscurrent === "false") continue;
    const title = plainText(xmlTag(item, "title"), 200);
    const desc = plainText(xmlTag(item, "description"), 320);
    const countryText = plainText(xmlTag(item, "gdacs:country"), 120);
    const country = countryFromText(countryText || title);
    const link = safeUrl(plainText(xmlTag(item, "link"), 500)) ?? "https://www.gdacs.org/";
    const from = xmlTag(item, "gdacs:fromdate") ?? xmlTag(item, "pubDate");
    const updated = xmlTag(item, "gdacs:datemodified") ?? xmlTag(item, "pubDate") ?? from;
    const id = xmlTag(item, "gdacs:eventid") ?? title;
    const severity: Severity = alert === "red" ? "critico" : alert === "orange" ? "importante" : "alerta";
    const occurred = from ? new Date(from) : new Date();
    if (Number.isNaN(occurred.getTime())) continue;
    const upd = updated ? new Date(updated) : occurred;
    out.push({
      id: `gdacs-${type}-${id}`,
      title: title || `${TYPES[type] ?? "Alerta"} (GDACS)`,
      summary: [desc, `Nivel de alerta GDACS: ${alert === "red" ? "rojo" : alert === "orange" ? "naranja" : "verde"}.`].filter(Boolean).join(" "),
      category: "desastres",
      subcategory: TYPES[type] ?? "Alerta",
      severity,
      verification: "confirmado",
      occurredAt: occurred.toISOString(),
      updatedAt: Number.isNaN(upd.getTime()) ? occurred.toISOString() : upd.toISOString(),
      lat,
      lon,
      precision: "exacta",
      place: countryText || country?.name || "Ubicación según GDACS",
      countryIso: country?.iso,
      country: country?.name,
      origin: "gdacs",
      sources: [{ name: "GDACS", url: link, kind: "oficial" }],
      url: link,
    });
  }
  return out;
}
