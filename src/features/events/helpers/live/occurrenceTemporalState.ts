import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";

export function computeOccurrenceTemporalState(occurrence: Occurrence, now: Date): OccurrenceTemporalState {
  const nowMs = now.getTime();
  const startsAtMs = new Date(occurrence.startsAt).getTime();
  const endsAtMs = new Date(occurrence.endsAt).getTime();

  if (endsAtMs < nowMs) return "ended";
  if (startsAtMs <= nowMs && nowMs <= endsAtMs) return "active";
  return "future";
}

// Distância "até agora" usada pra ordenar sessões da mais relevante pra
// menos relevante (RDN Evento em Andamento §3.4.2): uma sessão que começou
// há 10min e ainda está na janela é mais relevante que uma que começa em 3h.
export function occurrenceDistanceFromNow(occurrence: Occurrence, now: Date): number {
  const nowMs = now.getTime();
  const startsAtMs = new Date(occurrence.startsAt).getTime();
  const endsAtMs = new Date(occurrence.endsAt).getTime();

  if (startsAtMs <= nowMs && nowMs <= endsAtMs) return 0;
  return Math.min(Math.abs(nowMs - startsAtMs), Math.abs(nowMs - endsAtMs));
}
