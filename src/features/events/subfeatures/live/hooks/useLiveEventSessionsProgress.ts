import { useMemo } from "react";
import useNow from "@/shared/hooks/time/now/useNow";
import { computeOccurrenceCounts } from "@/features/events/subfeatures/live/helpers/computeOccurrenceCounts";
import type { EventLiveData } from "@/features/events/types/event.live.types";

// Sessões do evento (já sem órfãs — o backend filtra em toLiveOccurrences):
// "concluída" = a janela da sessão já terminou. `useNow` (30s) faz o contador
// avançar sozinho quando uma sessão acaba, sem depender de outro re-render.
export function useLiveEventSessionsProgress(event: EventLiveData | null) {
  const now = useNow(30_000);
  const occurrences = event?.occurrences;

  return useMemo(() => {
    const { total, ended, remaining } = computeOccurrenceCounts(occurrences ?? [], new Date(now));
    return { total, completed: ended, remaining, percent: total > 0 ? Math.round((ended / total) * 100) : 0 };
  }, [occurrences, now]);
}
