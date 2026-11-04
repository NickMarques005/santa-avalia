import type { OverviewGranularity } from "@/features/evaluations/types/evaluation.overview.types";

// Mesmo fuso em que o backend ancora os intervalos do gráfico.
const TIME_ZONE = "America/Sao_Paulo";

const dayFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: TIME_ZONE });
const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "short", year: "2-digit", timeZone: TIME_ZONE });

// A nota vem em % (0–100); a tela mostra na escala 0–10, com vírgula.
export const formatScore10 = (pct: number | null | undefined): string =>
  typeof pct === "number" ? (pct / 10).toFixed(1).replace(".", ",") : "—";

export const formatPercent = (pct: number | null | undefined): string =>
  typeof pct === "number" ? `${Math.round(pct)}%` : "—";

export interface DeltaInfo {
  text: string;
  direction: "up" | "down" | "flat";
}

// `delta` em pontos percentuais (taxa) ou em % da nota (convertido para a escala 0–10 quando `unit = "score"`).
export function formatDelta(delta: number | null | undefined, unit: "pp" | "score"): DeltaInfo | null {
  if (typeof delta !== "number") return null;
  const magnitude = Math.abs(unit === "score" ? delta / 10 : delta);
  const rounded = magnitude.toFixed(1).replace(".", ",").replace(/,0$/, "");
  if (rounded === "0") return { text: unit === "pp" ? "0 p.p." : "0", direction: "flat" };
  return { text: unit === "pp" ? `${rounded} p.p.` : rounded, direction: delta > 0 ? "up" : "down" };
}

// Rótulo do eixo X: "23/09" (dia/semana), "set/26" (mês); o último ponto do dia vira "hoje".
export function formatBucketLabel(iso: string, granularity: OverviewGranularity, isLast: boolean): string {
  const date = new Date(iso);
  if (granularity === "month") return monthFormatter.format(date).replace(".", "");
  if (granularity === "day" && isLast) return "hoje";
  return dayFormatter.format(date);
}
