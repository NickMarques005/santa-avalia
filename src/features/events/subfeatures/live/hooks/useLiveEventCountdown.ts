import { useMemo } from "react";
import useEventCountdown, { EventCountdownResult } from "@/features/events/hooks/useEventCountdown";
import type { EventLiveData } from "@/features/events/types/event.live.types";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";

export interface LiveEventCountdownResult extends EventCountdownResult {
  // Fração decorrida entre effectiveStartAt e effectiveEndAt (0 no início, 1 no fim), para o arco do
  // CircularCountdown. Deriva de countdown.totalMs, que o useCountdown já atualiza a cada tick; Date.now()
  // direto não re-renderizaria.
  progress: number;
}

// O timer do header é sempre "tempo restante
// até o fim" (mode: "untilEnd"), nunca "até começar" (esse é o preview de
// upcoming, fora do escopo do modo live).
export function useLiveEventCountdown(event: EventLiveData | null): LiveEventCountdownResult {
  // O fim que vale considera a prorrogação: estender o evento reinicia o "tempo restante".
  const scheduledEndAt = getScheduledEndAt(event);
  const result = useEventCountdown(null, scheduledEndAt);

  const startMs = event?.effectiveStartAt ? Date.parse(event.effectiveStartAt) : null;
  const endMs = scheduledEndAt ? Date.parse(scheduledEndAt) : null;
  const remainingMs = result.countdown?.totalMs;

  const progress = useMemo(() => {
    if (result.countdown?.isFinished) return 1;
    if (!startMs || !endMs || endMs <= startMs) return 0;

    const totalDurationMs = endMs - startMs;
    const elapsedMs = totalDurationMs - (remainingMs ?? totalDurationMs);
    return Math.min(1, Math.max(0, elapsedMs / totalDurationMs));
  }, [startMs, endMs, remainingMs, result.countdown?.isFinished]);

  return { ...result, progress };
}

export default useLiveEventCountdown;
