import { handle, ok } from "@/lib/api";
import { blobStore, hasBlobsContext } from "@/lib/db/blobs-client";

export const dynamic = "force-dynamic";

/** Diagnóstico sin datos: solo indica si Netlify Blobs responde y en cuánto tiempo. */
export const GET = handle(async () => {
  const out: Record<string, unknown> = { context: hasBlobsContext() };
  const t = Date.now();
  try {
    const r = await blobStore("argus-db").get("state");
    out.read = `ok ${Date.now() - t} ms`;
    out.hasState = !!r;
  } catch (e) {
    out.read = `error ${Date.now() - t} ms: ${(e as Error).message}`;
  }
  return ok(out);
});
