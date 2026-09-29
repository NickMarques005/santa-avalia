import type { Occurrence } from "@/shared/types/features/period/period.types";

export interface OccurrenceCounts {
  total: number;
  ended: number;
  remaining: number;
}

export function computeOccurrenceCounts(occurrences: Occurrence[], now: Date): OccurrenceCounts {
  const nowMs = now.getTime();
  const ended = occurrences.filter((occ) => new Date(occ.endsAt).getTime() < nowMs).length;
  return {
    total: occurrences.length,
    ended,
    remaining: occurrences.length - ended,
  };
}
