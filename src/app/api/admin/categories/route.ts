import { z } from "zod";
import { revalidatePath } from "next/cache";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { can } from "@/lib/workflow";
import { slugify } from "@/lib/text";

const cat = z.object({ slug: z.string().max(60), name: z.string().min(1).max(80), group: z.enum(["region", "tema"]), description: z.string().max(300), order: z.number().int(), active: z.boolean() });

export const PUT = handle(async (req: Request) => {
  await requireUser(can.manageCategories);
  const list = z.array(cat).max(100).parse(await req.json()).map((c) => ({ ...c, slug: slugify(c.slug || c.name) }));
  if (new Set(list.map((c) => c.slug)).size !== list.length) throw new Error("Hay categorías con el mismo identificador.");
  await repo().saveCategories(list);
  revalidatePath("/", "layout");
  return ok(list);
});
