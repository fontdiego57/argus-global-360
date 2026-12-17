import type { Metadata } from "next";
import Link from "next/link";
import VideoEmbed from "@/components/site/VideoEmbed";
import { publicQuery } from "@/lib/articles";

export const revalidate = 120;
export const metadata: Metadata = { title: "Videos", alternates: { canonical: "/videos" } };

export default async function VideosPage() {
  const { items } = await publicQuery({ limit: 200 });
  const vids = items.flatMap((a) => a.videos.map((v) => ({ a, v })));
  return (
    <div className="container pt-8">
      <header className="mb-6 border-b-2 border-ink pb-4">
        <h1 className="headline text-4xl md:text-5xl">Videos</h1>
        <p className="dek mt-2 text-lg">Explicaciones breves y material audiovisual con licencia.</p>
      </header>
      {vids.length ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {vids.map(({ a, v }, i) => (
            <div key={i}>
              <VideoEmbed url={v.url} title={v.title} credit={v.credit} />
              <Link href={`/noticia/${a.slug}`} className="headline -mt-4 block text-lg hover:underline">{a.title}</Link>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-16 text-center font-serif text-xl text-muted">Aún no hay videos publicados.</p>
      )}
    </div>
  );
}
