import { useMemo } from "react";
import useEventCountdown from "@/features/events/hooks/useEventCountdown";
import type { Occurrence } from "@/shared/types/features/period/period.types";

// Relógio da sessão ao vivo: tempo restante até `endsAt` (tick por segundo) e
// a fração já decorrida (0 → 1) pra posicionar o marcador "agora" na barra.
// Mesmo cálculo de useLiveEventCountdown, só que na janela da sessão: parte
// do `totalMs` do countdown (que re-renderiza a cada tick) em vez de Date.now().
export function useLiveSessionClock(occurrence: Occurrence | null) {
  const { countdown } = useEventCountdown(null, occurrence?.endsAt ?? null);

  const startMs = occurrence ? Date.parse(occurrence.startsAt) : null;
  const endMs = occurrence ? Date.parse(occurrence.endsAt) : null;
  const remainingMs = countdown?.totalMs;

  const progress = useMemo(() => {
    if (countdown?.isFinished) return 1;
    if (!startMs || !endMs || endMs <= startMs || remainingMs === undefined) return 0;

    const totalMs = endMs - startMs;
    return Math.min(1, Math.max(0, (totalMs - remainingMs) / totalMs));
  }, [startMs, endMs, remainingMs, countdown?.isFinished]);

  return { countdown, progress };
}
