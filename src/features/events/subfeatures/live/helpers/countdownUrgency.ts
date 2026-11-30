import type { CountdownMode } from "@/shared/types/time/countdown.types";

export type CountdownUrgency = "normal" | "warning" | "critical";

const WARNING_MS = 60 * 60 * 1000;
const CRITICAL_MS = 10 * 60 * 1000;

// Só o "tempo restante até o fim" tem urgência — "começa em" é neutro.
// < 1h alerta, < 10min crítico.
export function getCountdownUrgency(mode: CountdownMode, remainingMs?: number): CountdownUrgency {
  if (mode !== "untilEnd" || remainingMs === undefined) return "normal";
  if (remainingMs <= CRITICAL_MS) return "critical";
  if (remainingMs <= WARNING_MS) return "warning";
  return "normal";
}
