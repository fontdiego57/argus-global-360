/** Inserta videos de YouTube (modo sin cookies), Vimeo o archivos propios. */
export function embedUrl(url: string): { kind: "iframe" | "file"; src: string } | null {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${yt[1]}` };
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return { kind: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?dnt=1` };
  if (/\.(mp4|webm)(\?|$)/i.test(url)) return { kind: "file", src: url };
  return null;
}

export default function VideoEmbed({ url, title, credit }: { url: string; title: string; credit?: string }) {
  const e = embedUrl(url);
  return (
    <figure className="my-8">
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        {e?.kind === "iframe" && <iframe src={e.src} title={title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />}
        {e?.kind === "file" && <video src={e.src} controls preload="metadata" className="absolute inset-0 h-full w-full" />}
        {!e && <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-sans text-sm text-white/70">Video no disponible o URL no compatible.</p>}
      </div>
      <figcaption className="meta mt-2">{title}{credit ? ` · ${credit}` : ""}</figcaption>
    </figure>
  );
}
