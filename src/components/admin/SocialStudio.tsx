"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, CopyButton, Toast } from "./ui";

type Theme = "brand" | "dark" | "light";

export default function SocialStudio({ articles, current, caption, hashtags, reel, story, slides, igReady, isPublic, isDemo, canPublish }: {
  articles: { id: string; title: string }[]; current: string; caption: string; hashtags: string[]; reel: string; story: string[];
  slides: number; igReady: boolean; isPublic: boolean; isDemo: boolean; canPublish: boolean;
}) {
  const router = useRouter();
  const [theme, setTheme] = useState<Theme>("brand");
  const [cap, setCap] = useState(caption);
  const [script, setScript] = useState(reel);
  const [toast, setToast] = useState<{ msg: string; tone?: "ok" | "error" }>({ msg: "" });
  const [v] = useState(() => Date.now());
  const src = (f: string, extra = "") => `/api/social/${current}/${f}?theme=${theme}${extra}&v=${v}`;

  async function publish(type: "post" | "story" | "carousel") {
    if (!confirm(`¿Publicar en Instagram (${type})? Esta acción es pública e inmediata.`)) return;
    try {
      const r = await api<{ mediaId: string }>("/api/admin/instagram", { method: "POST", json: { articleId: current, type, caption: cap, theme } });
      setToast({ msg: `Publicado en Instagram (id ${r.mediaId}).` });
    } catch (e) { setToast({ msg: (e as Error).message, tone: "error" }); }
  }

  const pubDisabledReason = !igReady ? "Instagram no configurado (META_ACCESS_TOKEN, META_IG_USER_ID)" : !isPublic ? "La nota debe estar publicada" : isDemo ? "No se publica contenido de demostración" : !canPublish ? "Solo editores" : "";

  return (
    <div className="space-y-6">
      <Toast msg={toast.msg} tone={toast.tone} onClose={() => setToast({ msg: "" })} />
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-[16rem] flex-1"><span className="label">Nota</span>
          <select className="input" value={current} onChange={(e) => router.push(`/admin/redes?nota=${e.target.value}`)}>
            {articles.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
        </label>
        <label><span className="label">Estilo visual</span>
          <select className="input" value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
            <option value="brand">Azul de marca</option><option value="dark">Oscuro</option><option value="light">Claro</option>
          </select>
        </label>
      </div>
      {isDemo && <p className="border-l-2 border-gold pl-3 font-sans text-sm text-muted">Nota de demostración: las piezas llevan la leyenda «Demostración · contenido ficticio» y no pueden enviarse a Instagram.</p>}

      <div className="grid gap-6 lg:grid-cols-[auto_auto_1fr]">
        <figure>
          <p className="label">Historia 1080×1920</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src("story")} alt="Vista previa de historia" className="h-[480px] w-[270px] bg-line object-cover ring-1 ring-line" />
          <div className="mt-2 flex gap-2"><a className="btn-ghost !py-1 text-xs" href={src("story", "&download=1")}>Descargar PNG</a><button disabled={!!pubDisabledReason} title={pubDisabledReason} className="btn-ghost !py-1 text-xs" onClick={() => publish("story")}>Publicar</button></div>
        </figure>
        <figure>
          <p className="label">Publicación 1080×1350</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src("post")} alt="Vista previa de publicación" className="h-[400px] w-[320px] bg-line object-cover ring-1 ring-line" />
          <div className="mt-2 flex gap-2"><a className="btn-ghost !py-1 text-xs" href={src("post", "&download=1")}>Descargar PNG</a><button disabled={!!pubDisabledReason} title={pubDisabledReason} className="btn-ghost !py-1 text-xs" onClick={() => publish("post")}>Publicar</button></div>
        </figure>
        <div className="min-w-0 space-y-4">
          <div>
            <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Descripción para Instagram</span><CopyButton text={cap} /></div>
            <textarea className="input font-sans text-sm" rows={12} value={cap} onChange={(e) => setCap(e.target.value)} />
            <p className="meta mt-1">{cap.length}/2200 caracteres</p>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Hashtags</span><CopyButton text={hashtags.join(" ")} /></div>
            <p className="font-sans text-sm text-brand">{hashtags.join(" ")}</p>
          </div>
        </div>
      </div>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <p className="label !mb-0">Carrusel informativo ({slides} diapositivas, 1080×1350)</p>
          <button disabled={!!pubDisabledReason} title={pubDisabledReason} className="btn-ghost !py-1 text-xs" onClick={() => publish("carousel")}>Publicar carrusel</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {Array.from({ length: slides }, (_, i) => (
            <figure key={i} className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src("slide", `&slide=${i}`)} alt={`Diapositiva ${i + 1}`} loading="lazy" className="h-[250px] w-[200px] bg-line object-cover ring-1 ring-line" />
              <a className="meta mt-1 block underline" href={src("slide", `&slide=${i}&download=1`)}>Descargar {i + 1}</a>
            </figure>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section>
          <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Guion para reel (30–60 s)</span><CopyButton text={script} /></div>
          <textarea className="input font-mono text-xs" rows={10} value={script} onChange={(e) => setScript(e.target.value)} />
        </section>
        <section>
          <div className="mb-1 flex items-center justify-between"><span className="label !mb-0">Texto para historias (por pantalla)</span><CopyButton text={story.join("\n")} /></div>
          <ol className="space-y-2 font-sans text-sm">{story.map((t, i) => <li key={i} className="border-l-2 border-brand pl-3"><span className="meta">Pantalla {i + 1}:</span> {t}</li>)}</ol>
        </section>
      </div>
      <p className="meta">Las piezas se generan solo con el texto ya verificado de la nota. Para variantes redactadas con IA usa la «Cola de IA» (descripción, guion de reel, carrusel); quedarán pendientes de aprobación.</p>
    </div>
  );
}
