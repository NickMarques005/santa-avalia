import { formatCount } from "@/shared/utils/string/pluralize";

export const MINUTE_MS = 60_000;
export const HOUR_MS = 60 * MINUTE_MS;
export const DAY_MS = 24 * HOUR_MS;

// "12 dias" · "1 dia" · "5 horas" · "20 min" · "menos de 1 min"
export function formatTimeSpan(diffMs: number): string {
  if (diffMs >= DAY_MS) return formatCount(Math.floor(diffMs / DAY_MS), "dia", "dias");
  if (diffMs >= HOUR_MS) return formatCount(Math.floor(diffMs / HOUR_MS), "hora", "horas");
  if (diffMs >= MINUTE_MS) return `${Math.floor(diffMs / MINUTE_MS)} min`;
  return "menos de 1 min";
}
