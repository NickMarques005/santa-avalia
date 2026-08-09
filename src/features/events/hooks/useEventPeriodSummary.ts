import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import {
  computeEventPeriodSummary,
  computeOverallPeriodLabel,
  EventPeriodSummaryResult,
} from "@/features/events/helpers/eventPeriodSummaryHandler";

export interface UseEventPeriodSummaryResult extends EventPeriodSummaryResult {
  overallPeriodLabel: string;
}

// Wrapper de hook para consumo em componentes — memoiza o cálculo do summary
// e do label geral do período. A lógica de fato mora em eventPeriodSummary,
// reutilizável fora de componentes também.
export function useEventPeriodSummary(
  slots: EventPeriodSlot[] = [],
  startDate?: string | null,
  endDate?: string | null,
): UseEventPeriodSummaryResult {
  const { slotSummaries, totalMinutes } = computeEventPeriodSummary(
    slots,
    startDate ?? "",
    endDate,
  );
  const overallPeriodLabel = computeOverallPeriodLabel(
    startDate ?? "",
    endDate,
  );
  return { slotSummaries, totalMinutes, overallPeriodLabel };
}
