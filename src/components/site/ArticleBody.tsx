import Image from "next/image";
import { inlineHtml, parseMarkup, type Block } from "@/lib/markup";
import BarChart from "./BarChart";
import VideoEmbed from "./VideoEmbed";

const H = ({ text }: { text: string }) => <span dangerouslySetInnerHTML={{ __html: inlineHtml(text) }} />;

function Labeled({ tone, label, children }: { tone: "fact" | "statement" | "developing" | "analysis"; label: string; children: React.ReactNode }) {
  const styles = {
    fact: "border-ok/70",
    statement: "border-brand/70",
    developing: "border-alert bg-alert/[0.04]",
    analysis: "border-gold bg-gold/[0.06]",
  }[tone];
  const labelColor = { fact: "text-ok", statement: "text-brand", developing: "text-alert", analysis: "text-gold" }[tone];
  return (
    <div className={`mb-5 border-l-[3px] pl-4 ${styles} ${tone === "developing" || tone === "analysis" ? "py-3 pr-3" : ""}`}>
      <div className={`mb-1 font-sans text-[10px] font-bold uppercase leading-snug tracking-[0.16em] ${labelColor}`}>{label}</div>
      {children}
    </div>
  );
}

function render(b: Block, i: number) {
  switch (b.type) {
    case "h": return <h2 key={i}>{b.text}</h2>;
    case "p": return <p key={i}><H text={b.text} /></p>;
    case "fact": return <Labeled key={i} tone="fact" label="Hecho confirmado"><p className="!mb-0"><H text={b.text} /></p></Labeled>;
    case "statement": return <Labeled key={i} tone="statement" label={`Declaración · ${b.who}`}><p className="!mb-0 italic"><H text={b.text} /></p></Labeled>;
    case "developing": return <Labeled key={i} tone="developing" label="En desarrollo · no confirmado"><p className="!mb-0"><H text={b.text} /></p></Labeled>;
    case "analysis": return <Labeled key={i} tone="analysis" label="Análisis editorial"><p className="!mb-0"><H text={b.text} /></p></Labeled>;
    case "quote":
      return (
        <blockquote key={i} className="my-8 border-t border-ink pt-4">
          <p className="!mb-2 !font-serif !text-2xl !leading-snug !text-ink"><H text={`«${b.text.replace(/^[«"]|[»"]$/g, "")}»`} /></p>
          {b.who && <footer className="meta">— {b.who}</footer>}
        </blockquote>
      );
    case "image":
      return (
        <figure key={i} className="my-8">
          <div className="relative aspect-[3/2] w-full bg-line">{b.url && <Image src={b.url} alt={b.caption} fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />}</div>
          <figcaption className="meta mt-2">{b.caption} {b.credit && <span className="text-muted/80">Foto: {b.credit}{b.license ? ` · ${b.license}` : ""}</span>}</figcaption>
        </figure>
      );
    case "video": return <VideoEmbed key={i} url={b.url} title={b.title} />;
    case "chart": return <BarChart key={i} {...b} />;
    case "map":
      return (
        <figure key={i} className="my-6 border border-line p-4 font-sans text-sm">
          <span className="kicker">Ubicación</span>
          <p className="mt-1">{b.label} — {b.lat.toFixed(2)}, {b.lng.toFixed(2)} · <a className="text-brand underline" href={`/mapa?lat=${b.lat}&lng=${b.lng}`}>ver en el mapa</a></p>
        </figure>
      );
  }
}

export default function ArticleBody({ source }: { source: string }) {
  return <div className="article-body">{parseMarkup(source).map(render)}</div>;
}
