// Función programada de Netlify: actualiza las fuentes externas del Radar cada 30 minutos aunque nadie visite
// el sitio. Solo corre en el despliegue de producción; las versiones de prueba se actualizan al consultarse.
import { runIngest } from "../../src/lib/radar/ingest";

export default async () => {
  const result = await runIngest();
  console.log("[radar-ingest]", JSON.stringify(result));
  return new Response("ok");
};

export const config = { schedule: "*/30 * * * *" };
