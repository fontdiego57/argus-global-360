import MediaLibrary from "@/components/admin/MediaLibrary";
import { repo } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { can } from "@/lib/workflow";
import { isSupabase } from "@/lib/env";

export default async function Media() {
  const user = (await getSessionUser())!;
  const items = await repo().listMedia();
  return (
    <div>
      <h1 className="headline text-3xl">Fotos y videos</h1>
      <p className="meta mb-6 mt-1">Biblioteca con autoría, procedencia y licencia de cada archivo. {isSupabase() ? "Almacenamiento: Supabase Storage." : "Almacenamiento local (public/uploads): en producción configure Supabase Storage."}</p>
      <MediaLibrary items={items} canDelete={can.deleteArticle(user.role)} />
    </div>
  );
}
