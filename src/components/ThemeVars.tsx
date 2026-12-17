import type { SiteSettings } from "@/lib/types";

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (c: number[], t: number[], p: number) => c.map((v, i) => Math.round(v + (t[i] - v) * p));
const triplet = (c: number[]) => c.join(" ");

/** Inyecta los colores de marca configurados en el panel como variables CSS. */
export default function ThemeVars({ s }: { s: Pick<SiteSettings, "colorBrand" | "colorAlert" | "colorInk"> }) {
  const brand = rgb(s.colorBrand), alert = rgb(s.colorAlert), ink = rgb(s.colorInk);
  const css = `:root{--brand:${triplet(brand)};--alert:${triplet(alert)}}html:not(.dark){--ink:${triplet(ink)}}` +
    `.dark{--brand:${triplet(mix(brand, [255, 255, 255], 0.55))};--alert:${triplet(mix(alert, [255, 255, 255], 0.2))}}`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

/** Evita el destello de tema incorrecto antes de hidratar. */
export function ThemeScript() {
  const js = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
