import type { CategoryId, Severity, Verification } from "./types";

export const CATEGORIES: { id: CategoryId; label: string; color: string }[] = [
  { id: "conflictos", label: "Conflictos internacionales", color: "#ef4444" },
  { id: "mexico", label: "México y seguridad nacional", color: "#22c55e" },
  { id: "geopolitica", label: "Geopolítica", color: "#38bdf8" },
  { id: "defensa", label: "Defensa e industria militar", color: "#94a3b8" },
  { id: "economia", label: "Economía y mercados", color: "#14b8a6" },
  { id: "energia", label: "Energía, metales y recursos", color: "#d4a72c" },
  { id: "maritimo", label: "Comercio marítimo", color: "#0ea5e9" },
  { id: "desastres", label: "Desastres naturales", color: "#f97316" },
  { id: "tecnologia", label: "Tecnología", color: "#a855f7" },
  { id: "salud", label: "Salud internacional", color: "#ec4899" },
];

export const SEVERITIES: { id: Severity; label: string; color: string }[] = [
  { id: "critico", label: "Crítico", color: "#ef4444" },
  { id: "importante", label: "Importante", color: "#f97316" },
  { id: "alerta", label: "Alerta", color: "#facc15" },
  { id: "estabilizacion", label: "Estabilización", color: "#22c55e" },
  { id: "info", label: "Informativo", color: "#60a5fa" },
];

export const VERIFICATIONS: { id: Verification; label: string; help: string }[] = [
  { id: "confirmado", label: "Confirmado", help: "Información suficientemente corroborada o dato oficial" },
  { id: "en_desarrollo", label: "En desarrollo", help: "Acontecimiento con información incompleta" },
  { id: "pendiente", label: "Pendiente", help: "Una sola fuente periodística; requiere investigación" },
  { id: "disputado", label: "Disputado", help: "Existen versiones contradictorias" },
  { id: "desmentido", label: "Desmentido", help: "Información desacreditada" },
  { id: "actualizado", label: "Actualizado", help: "Existen novedades verificadas" },
];

export function relevanceLabel(score: number): string {
  if (score >= 90) return "Crítico";
  if (score >= 75) return "Muy alto";
  if (score >= 50) return "Alto";
  if (score >= 25) return "Moderado";
  return "Bajo";
}

export const categoryById = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof CATEGORIES)[number]
>;
export const severityById = Object.fromEntries(SEVERITIES.map((s) => [s.id, s])) as Record<
  Severity,
  (typeof SEVERITIES)[number]
>;
export const verificationById = Object.fromEntries(VERIFICATIONS.map((v) => [v.id, v])) as Record<
  Verification,
  (typeof VERIFICATIONS)[number]
>;
