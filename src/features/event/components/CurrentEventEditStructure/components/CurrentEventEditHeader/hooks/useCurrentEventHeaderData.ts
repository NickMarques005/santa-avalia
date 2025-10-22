import { useMemo } from "react";
import type { EventPeriod } from "@/shared/types/features/period/period.types";
import { formatEventPeriod, countOccurrencesForPeriod } from "@/shared/utils/period/formatPeriod";
import { AcademicEvent } from "@/shared/types/features/event/event.types";

export function useCurrentEventHeaderData(currentEvent?: AcademicEvent | null) {
  return useMemo(() => {
    if (!currentEvent) {
      return {
        title: undefined,
        subtitle: undefined,
        imgSrc: undefined,
        period: undefined as EventPeriod | undefined,
        periodLabel: "",
        occurrencesCount: 0,
        occurrencesLabel: "Sem horários",
        memberCount: 0,
        meta: {
          locationName: "",
        },
      };
    }

    const periodObj = currentEvent.period ?? undefined;
    const periodLabel = formatEventPeriod(periodObj, { showSlotsHint: false });

    const { count: occurrencesCount, isTruncated } = countOccurrencesForPeriod(periodObj, {
      maxDaysLimit: 365,
      maxSample: 1,
    });

    const occurrencesLabel = occurrencesCount
      ? `${occurrencesCount} horário${occurrencesCount === 1 ? "" : "s"}${isTruncated ? " (parcial)" : ""}`
      : "Sem horários";

    return {
      title: currentEvent.name,
      subtitle: currentEvent.shortDescription ?? undefined,
      imgSrc: currentEvent.image?.url ?? undefined,
      period: periodObj,
      periodLabel: periodLabel ?? "",
      occurrencesCount,
      occurrencesLabel,
      memberCount: (currentEvent.memberIds ?? []).length,
      meta: {
        locationName: currentEvent.location?.name ?? "",
      },
    };
  }, [currentEvent]);
}

export type UseCurrentEventHeaderDataReturn = ReturnType<typeof useCurrentEventHeaderData>;