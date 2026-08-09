import { useCallback, useState } from "react";
import type { EventTaskPhase } from "@/features/events/types/event-task.types";
import { getExpansionRatioByDistance } from "@/features/events/helpers/eventMainTask.helpers";

export function useEventMainTaskCardExpansion() {
  const [activePhase, setActivePhase] = useState<EventTaskPhase | null>(null);

  const toggle = useCallback((phase: EventTaskPhase) => {
    setActivePhase((prev) => (prev === phase ? null : phase));
  }, []);

  const getExpansionRatio = useCallback(
    (phase: EventTaskPhase): number => {
      if (activePhase == null || phase == null) return 0;
      const distance = Math.abs(Number(activePhase) - Number(phase));
      if (!Number.isFinite(distance)) return 0;
      return getExpansionRatioByDistance(distance);
    },
    [activePhase],
  );

  const isActivePhase = useCallback(
    (phase: EventTaskPhase) => activePhase != null && activePhase === phase,
    [activePhase],
  );

  return { activePhase, toggle, getExpansionRatio, isActivePhase };
}
