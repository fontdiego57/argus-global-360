/**
 * Indicadores económicos. Cada indicador tiene una cadena de proveedores.
 * NUNCA se inventan cotizaciones: si ningún proveedor responde, el
 * indicador se devuelve con status "unavailable".
 */
import "server-only";

export interface Quote {
  key: string;
  label: string;
  unit: string;
  status: "live" | "unavailable";
  value: number | null;
  changePct: number | null;
  asOf: string | null;
  source: string | null;
  note?: string;
}

interface Def {
  key: string;
  label: string;
  unit: string;
  providers: (() => Promise<Omit<Quote, "key" | "label" | "unit" | "status"> | null>)[];
}

const REVALIDATE = 300; // segundos de caché
const j = async (url: string, init?: RequestInit) => {
  const r = await fetch(url, { ...init, next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(6000) } as RequestInit);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};
const safe = <T,>(fn: () => Promise<T>) => async () => {
  try {
    return await fn();
  } catch {
    return null;
  }
};

// --- Frankfurter (BCE): sin clave ---
const frankfurter = (from: string, to: string) =>
  safe(async () => {
    const end = new Date().toISOString().slice(0, 10);
    const start = new Date(Date.now() - 10 * 86400_000).toISOString().slice(0, 10);
    const d = await j(`https://api.frankfurter.app/${start}..${end}?from=${from}&to=${to}`);
    const days = Object.keys(d.rates).sort();
    if (!days.length) return null;
    const last = d.rates[days.at(-1)!][to];
    const prev = days.length > 1 ? d.rates[days.at(-2)!][to] : null;
    const cross = from !== "EUR" && to !== "EUR";
    return {
      value: last, changePct: prev ? ((last - prev) / prev) * 100 : null, asOf: days.at(-1)!,
      source: cross ? "BCE vía Frankfurter · referencia diaria, cruce vía EUR" : "BCE vía Frankfurter · referencia diaria",
    };
  });

// --- Banco de México (SIE): FIX oficial USD/MXN. Requiere BANXICO_TOKEN (gratuito). ---
const banxicoFix = safe(async () => {
  const token = process.env.BANXICO_TOKEN;
  if (!token) return null;
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const end = new Date(), start = new Date(Date.now() - 12 * 86400_000);
  const d = await j(`https://www.banxico.org.mx/SieAPIRest/service/v1/series/SF43718/datos/${iso(start)}/${iso(end)}`, { headers: { "Bmx-Token": token, Accept: "application/json" } });
  const rows = (d?.bmx?.series?.[0]?.datos ?? []).filter((r: { dato: string }) => r.dato && r.dato !== "N/E");
  if (!rows.length) return null;
  const toIso = (f: string) => { const [dd, mm, yyyy] = f.split("/"); return `${yyyy}-${mm}-${dd}`; };
  const last = Number(rows.at(-1).dato), prev = rows.length > 1 ? Number(rows.at(-2).dato) : null;
  return { value: last, changePct: prev ? ((last - prev) / prev) * 100 : null, asOf: toIso(rows.at(-1).fecha), source: "Banxico · tipo de cambio FIX" };
});

// --- CoinGecko: sin clave (clave demo opcional) ---
const coingecko = safe(async () => {
  const headers: Record<string, string> = {};
  if (process.env.COINGECKO_API_KEY) headers["x-cg-demo-api-key"] = process.env.COINGECKO_API_KEY;
  const d = await j("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true", { headers });
  const b = d.bitcoin;
  if (!b?.usd) return null;
  return { value: b.usd, changePct: b.usd_24h_change ?? null, asOf: new Date(b.last_updated_at * 1000).toISOString(), source: "CoinGecko" };
});

// --- gold-api.com: oro y plata al contado, sin clave (USD y otras divisas) ---
const goldApi = (symbol: "XAU" | "XAG", currency: "USD" | "MXN" = "USD") =>
  safe(async () => {
    const d = await j(`https://api.gold-api.com/price/${symbol}${currency === "USD" ? "" : `/${currency}`}`);
    const price = Number(d?.price);
    if (!Number.isFinite(price) || price <= 0 || d.currency !== currency) return null;
    const fx = currency !== "USD" && d.exchangeRate ? ` · tipo de cambio ${Number(d.exchangeRate).toFixed(4)}` : "";
    return { value: price, changePct: null, asOf: d.updatedAt ?? null, source: `gold-api.com · precio spot${fx}` };
  });

// --- Financial Modeling Prep: requiere FMP_API_KEY ---
const fmp = (symbol: string) =>
  safe(async () => {
    const key = process.env.FMP_API_KEY;
    if (!key) return null;
    const d = await j(`https://financialmodelingprep.com/stable/quote?symbol=${encodeURIComponent(symbol)}&apikey=${key}`);
    const q = Array.isArray(d) ? d[0] : null;
    if (!q?.price) return null;
    return { value: q.price, changePct: q.changePercentage ?? q.changesPercentage ?? null, asOf: q.timestamp ? new Date(q.timestamp * 1000).toISOString() : null, source: "Financial Modeling Prep" };
  });

// --- Alpha Vantage: requiere ALPHAVANTAGE_API_KEY ---
const alphaCommodity = (fn: "WTI" | "BRENT") =>
  safe(async () => {
    const key = process.env.ALPHAVANTAGE_API_KEY;
    if (!key) return null;
    const d = await j(`https://www.alphavantage.co/query?function=${fn}&interval=daily&apikey=${key}`);
    const rows = (d.data || []).filter((r: { value: string }) => r.value !== ".");
    if (!rows.length) return null;
    const last = Number(rows[0].value), prev = rows[1] ? Number(rows[1].value) : null;
    return { value: last, changePct: prev ? ((last - prev) / prev) * 100 : null, asOf: rows[0].date, source: "Alpha Vantage (EIA)" };
  });
const alphaMetal = (symbol: "GOLD" | "SILVER") =>
  safe(async () => {
    const key = process.env.ALPHAVANTAGE_API_KEY;
    if (!key) return null;
    const d = await j(`https://www.alphavantage.co/query?function=GOLD_SILVER_SPOT&symbol=${symbol}&apikey=${key}`);
    const price = Number(d.price ?? d.data?.price);
    if (!price) return null;
    return { value: price, changePct: null, asOf: d.timestamp ?? null, source: "Alpha Vantage" };
  });

export const INDICATORS: Def[] = [
  { key: "gold", label: "Oro", unit: "USD/oz", providers: [goldApi("XAU"), fmp("GCUSD"), alphaMetal("GOLD")] },
  { key: "silver", label: "Plata", unit: "USD/oz", providers: [goldApi("XAG"), fmp("SIUSD"), alphaMetal("SILVER")] },
  { key: "gold_mxn", label: "Oro en pesos", unit: "MXN/oz", providers: [goldApi("XAU", "MXN")] },
  { key: "silver_mxn", label: "Plata en pesos", unit: "MXN/oz", providers: [goldApi("XAG", "MXN")] },
  { key: "usdmxn", label: "Dólar / Peso", unit: "MXN", providers: [banxicoFix, fmp("USDMXN"), frankfurter("USD", "MXN")] },
  { key: "eurusd", label: "Euro / Dólar", unit: "USD", providers: [frankfurter("EUR", "USD"), fmp("EURUSD")] },
  { key: "wti", label: "Petróleo WTI", unit: "USD/barril", providers: [fmp("CLUSD"), alphaCommodity("WTI")] },
  { key: "brent", label: "Petróleo Brent", unit: "USD/barril", providers: [fmp("BZUSD"), alphaCommodity("BRENT")] },
  { key: "spx", label: "S&P 500", unit: "pts", providers: [fmp("^GSPC")] },
  { key: "ndx", label: "Nasdaq Composite", unit: "pts", providers: [fmp("^IXIC")] },
  { key: "btc", label: "Bitcoin", unit: "USD", providers: [coingecko, fmp("BTCUSD")] },
];

const TROY_OZ_G = 31.1034768;
const GOLD_GRAM = { key: "gold_mxn_g", label: "Oro por gramo", unit: "MXN/g" };

/** Oro por gramo en pesos: cálculo directo a partir de la onza troy en pesos (no es otro proveedor). */
function withGoldGram(list: Quote[]): Quote[] {
  const i = list.findIndex((q) => q.key === "gold_mxn");
  if (i < 0) return list;
  const oz = list[i];
  const g: Quote =
    oz.status === "live" && oz.value !== null
      ? { ...oz, ...GOLD_GRAM, value: oz.value / TROY_OZ_G, source: `${oz.source ?? ""} · onza ÷ 31.1035 g` }
      : unavailable("Sin precio del oro en pesos para calcular el gramo.")(GOLD_GRAM);
  return [...list.slice(0, i + 1), g, ...list.slice(i + 1)];
}

export async function getQuotes(): Promise<Quote[]> {
  if (process.env.MARKETS_DISABLED === "1") return withGoldGram(INDICATORS.map(unavailable("Indicadores desactivados por configuración.")));
  return withGoldGram(await Promise.all(
    INDICATORS.map(async (d) => {
      for (const p of d.providers) {
        const r = await p();
        if (r && Number.isFinite(r.value)) return { key: d.key, label: d.label, unit: d.unit, status: "live" as const, ...r };
      }
      return unavailable("Sin conexión activa con un proveedor de datos.")(d);
    }),
  ));
}

const unavailable = (note: string) => (d: Pick<Def, "key" | "label" | "unit">): Quote => ({
  key: d.key, label: d.label, unit: d.unit, status: "unavailable", value: null, changePct: null, asOf: null, source: null, note,
});
