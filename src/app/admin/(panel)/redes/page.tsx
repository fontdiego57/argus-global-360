import SocialStudio from "@/components/admin/SocialStudio";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { caption, carousel, hashtags, reelScript, storyFrames } from "@/lib/social";
import { instagramConfigured } from "@/lib/instagram";
import { can, isPublic } from "@/lib/workflow";

export default async function Social({ searchParams }: { searchParams: Promise<{ nota?: string }> }) {
  const { nota } = await searchParams;
  const user = (await getSessionUser())!;
  const [s, { items }] = await Promise.all([getSettings(), repo().listArticles({ sort: "updated", limit: 200 })]);
  const list = items.filter((a) => a.title);
  const a = list.find((x) => x.id === nota) ?? list[0];
  return (
    <div>
      <h1 className="headline text-3xl">Instagram y redes sociales</h1>
      <p className="meta mb-6 mt-1">Historias, publicaciones, carruseles, guiones y descripciones generados a partir de cada nota, con la identidad visual del medio.</p>
      {!a ? <p className="meta">Crea una nota primero.</p> : (
        <SocialStudio
          key={a.id}
          articles={list.map((x) => ({ id: x.id, title: x.title }))}
          current={a.id}
          caption={caption(a, s)}
          hashtags={hashtags(a, s)}
          reel={reelScript(a)}
          story={storyFrames(a)}
          slides={carousel(a).length}
          igReady={instagramConfigured()}
          isPublic={isPublic(a)}
          isDemo={a.isDemo}
          canPublish={can.publish(user.role)}
        />
      )}
    </div>
  );
}
