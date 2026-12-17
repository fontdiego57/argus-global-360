import { revalidatePath } from "next/cache";
import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { repo } from "@/lib/db";
import { sanitizeSettings } from "@/lib/settings";
import { can } from "@/lib/workflow";

export const PUT = handle(async (req: Request) => {
  await requireUser(can.manageSettings);
  const cur = await repo().getSettings();
  const next = sanitizeSettings(await req.json(), cur);
  await repo().saveSettings(next);
  revalidatePath("/", "layout");
  return ok(next);
});
