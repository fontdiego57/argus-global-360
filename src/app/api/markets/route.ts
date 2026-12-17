import { getQuotes } from "@/lib/markets";

export const revalidate = 300;
export async function GET() {
  return Response.json({ quotes: await getQuotes(), note: "Los indicadores sin proveedor activo se devuelven con status=unavailable; nunca se simulan." });
}
