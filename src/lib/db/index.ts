import "server-only";
import type { Repository } from "./repo";
import { localRepo } from "./local";
import { supabaseRepo } from "./supabase";
import { blobsRepo, isBlobs } from "./blobs";
import { isSupabase } from "../env";

/** Devuelve el repositorio activo según las variables de entorno. */
export function repo(): Repository {
  return isSupabase() ? supabaseRepo : isBlobs() ? blobsRepo : localRepo;
}
export type { Repository };
