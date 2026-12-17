import type { Article, Role, WorkflowStatus } from "./types";
import { WORKFLOW_STATUSES } from "./types";

export const STATUS_LABEL: Record<WorkflowStatus, string> = {
  detectada: "Noticia detectada",
  investigacion: "Investigación",
  redaccion: "Redacción",
  verificacion: "Verificación de fuentes",
  produccion: "Producción multimedia",
  pendiente: "Pendiente de aprobación",
  aprobada: "Aprobada",
  programada: "Programada",
  publicada: "Publicada",
};

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Administrador",
  editor: "Editor",
  reportero: "Reportero",
  colaborador: "Colaborador",
};

export const statusIndex = (s: WorkflowStatus) => WORKFLOW_STATUSES.indexOf(s);

/** Estados a los que puede llevar una nota cada rol (como máximo). */
const ROLE_CEILING: Record<Role, WorkflowStatus> = {
  admin: "publicada",
  editor: "publicada",
  reportero: "pendiente",
  colaborador: "redaccion",
};

export const can = {
  publish: (r: Role) => r === "admin" || r === "editor",
  approveAI: (r: Role) => r === "admin" || r === "editor",
  manageUsers: (r: Role) => r === "admin",
  manageSettings: (r: Role) => r === "admin",
  manageCategories: (r: Role) => r === "admin" || r === "editor",
  deleteArticle: (r: Role) => r === "admin" || r === "editor",
  editAny: (r: Role) => r === "admin" || r === "editor",
};

export interface TransitionResult {
  ok: boolean;
  errors: string[];
}

/**
 * Valida un cambio de estado. Reglas:
 *  - Hacia atrás siempre se permite (devolver a redacción, etc.).
 *  - Hacia adelante: un paso a la vez, salvo editores que pueden saltar.
 *  - Cada rol tiene un estado máximo.
 *  - Salir de verificación exige fuentes y que todas estén verificadas.
 *  - Contenido generado por IA no puede aprobarse sin aprobación humana explícita.
 *  - Programar exige fecha futura; publicar exige campos completos.
 */
export function validateTransition(
  article: Pick<
    Article,
    "status" | "sources" | "aiGenerated" | "aiApprovedBy" | "scheduledAt" | "title" | "summary" | "body" | "heroImage" | "category"
  >,
  to: WorkflowStatus,
  role: Role,
  now: Date = new Date(),
): TransitionResult {
  const errors: string[] = [];
  const from = article.status;
  const fi = statusIndex(from);
  const ti = statusIndex(to);
  if (ti < 0) return { ok: false, errors: ["Estado desconocido."] };
  if (from === to) return { ok: true, errors: [] };

  if (ti > statusIndex(ROLE_CEILING[role])) {
    errors.push(`Tu rol (${ROLE_LABEL[role]}) no puede mover notas a «${STATUS_LABEL[to]}».`);
  }

  if (ti > fi) {
    const isEditor = can.publish(role);
    if (!isEditor && ti - fi > 1) errors.push("Solo puedes avanzar un paso a la vez.");

    const passesVerification = fi <= statusIndex("verificacion") && ti > statusIndex("verificacion");
    if (passesVerification || ti > statusIndex("verificacion")) {
      if (article.sources.length === 0) errors.push("La nota necesita al menos una fuente verificable.");
      const unverified = article.sources.filter((s) => !s.verified);
      if (unverified.length) errors.push(`Hay ${unverified.length} fuente(s) sin verificar.`);
    }
    if (ti >= statusIndex("aprobada")) {
      if (article.aiGenerated && !article.aiApprovedBy)
        errors.push("Contenido generado con IA: requiere aprobación humana explícita antes de aprobarse.");
      if (!article.title?.trim()) errors.push("Falta el titular.");
      if (!article.summary?.length) errors.push("Falta el resumen ejecutivo.");
      if (!article.body?.trim()) errors.push("Falta el desarrollo de la nota.");
      if (!article.category) errors.push("Falta la categoría.");
      if (article.heroImage && article.heroImage.url && (!article.heroImage.credit || !article.heroImage.license))
        errors.push("La fotografía principal necesita crédito y licencia.");
    }
    if (to === "programada") {
      if (!article.scheduledAt) errors.push("Indica fecha y hora de publicación.");
      else if (new Date(article.scheduledAt).getTime() <= now.getTime()) errors.push("La fecha programada debe ser futura.");
    }
  }
  return { ok: errors.length === 0, errors };
}

export function isPublic(a: Pick<Article, "status" | "publishedAt" | "scheduledAt">, now = new Date()): boolean {
  if (a.status === "publicada") return true;
  return a.status === "programada" && !!a.scheduledAt && new Date(a.scheduledAt) <= now;
}
