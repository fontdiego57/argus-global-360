// Almacenamiento del Radar: Netlify Blobs (incluido en el plan gratuito) mediante el cliente propio del sitio,
// y archivos locales en desarrollo.
import { promises as fs } from "node:fs";
import path from "node:path";
import { blobStore, hasBlobsContext } from "../db/blobs-client";

export interface KV {
  getJSON<T>(key: string): Promise<T | null>;
  setJSON(key: string, value: unknown): Promise<void>;
  kind: "blobs" | "file";
}

const STORE_NAME = "argus-radar";

export async function openStore(): Promise<KV> {
  if (hasBlobsContext()) {
    const store = blobStore(STORE_NAME, 8000);
    return {
      kind: "blobs",
      async getJSON<T>(key: string) {
        return (await store.getJSON<T>(key))?.data ?? null;
      },
      async setJSON(key: string, value: unknown) {
        await store.setJSON(key, value);
      },
    };
  }
  const dir = path.join(process.cwd(), ".data", "radar");
  return {
    kind: "file",
    async getJSON<T>(key: string) {
      try {
        return JSON.parse(await fs.readFile(path.join(dir, `${key}.json`), "utf8")) as T;
      } catch {
        return null;
      }
    },
    async setJSON(key: string, value: unknown) {
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, `${key}.json`);
      await fs.writeFile(`${file}.tmp`, JSON.stringify(value));
      await fs.rename(`${file}.tmp`, file);
    },
  };
}
