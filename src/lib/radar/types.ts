// Tipos compartidos de Argus Radar (servidor y cliente).

export type CategoryId =
  | "conflictos"
  | "mexico"
  | "geopolitica"
  | "defensa"
  | "economia"
  | "energia"
  | "maritimo"
  | "desastres"
  | "tecnologia"
  | "salud";

/** Gravedad del acontecimiento (independiente de relevancia y de confianza). */
export type Severity = "critico" | "importante" | "alerta" | "estabilizacion" | "info";

/** Estado de verificación periodística. */
export type Verification =
  | "confirmado"
  | "en_desarrollo"
  | "pendiente"
  | "disputado"
  | "desmentido"
  | "actualizado";

/** Precisión de la ubicación. Todo lo que no sea "exacta" se muestra como aproximado. */
export type Precision = "exacta" | "ciudad" | "estado" | "pais";

export type OriginId = "usgs" | "gdacs" | "eonet" | "gdelt" | "onu" | "f24" | "insight" | "infobae" | "argus";

export interface RadarSourceRef {
  name: string;
  url: string;
  /** oficial = organismo público; datos = sistema de monitoreo; medio = periodístico; argus = nota propia */
  kind: "oficial" | "datos" | "medio" | "argus";
}

export interface RadarEvent {
  id: string;
  title: string;
  /** Resumen breve. Nunca se copia el texto completo de terceros. */
  summary?: string;
  category: CategoryId;
  subcategory?: string;
  severity: Severity;
  /** Índice editorial orientativo 0-100 (no es una medición científica). */
  relevance: number;
  verification: Verification;
  /** ISO 8601 UTC del hecho (o de la primera detección cuando la fuente no da la hora del hecho). */
  occurredAt: string;
  updatedAt: string;
  lat: number;
  lon: number;
  precision: Precision;
  place: string;
  countryIso?: string;
  country?: string;
  /** Código ISO 3166-2 de la entidad federativa cuando aplica (MX-JAL, etc.). */
  mxState?: string;
  origin: OriginId;
  sources: RadarSourceRef[];
  /** Enlace principal: nota de Argus si existe; si no, la fuente original. */
  url: string;
  lang?: string;
  /** true cuando la hora es de detección (p. ej. GDELT) y no la del hecho. */
  timeIsDetection?: boolean;
}

export interface SourceStatus {
  id: OriginId | string;
  name: string;
  url: string;
  ok: boolean;
  count: number;
  lastAttempt?: string;
  lastSuccess?: string;
  lastError?: string;
}

export interface RadarSnapshot {
  version: 1;
  generatedAt: string;
  events: RadarEvent[];
  sources: SourceStatus[];
  /** Ventana de retención en días. */
  retentionDays: number;
}
