import { useMemo, useState, useCallback } from "react";
import {
  ResourceActivityChartPoint,
  ResourceActivityEvent,
  ResourceActivityPeriodKey,
} from "@/features/events/types/edit/resource/resource-activity.types";
import { resourceActivityRecordsMock } from "@/features/events/mocks/resourceActivityMockData";
import { RESOURCE_ACTIVITY_PERIOD_TOTAL_LABEL } from "@/features/events/constants/eventResourceActivity.options";
import { groupResourceActivityByPeriod } from "@/features/events/helpers/groupResourceActivityByPeriod";

interface UseResourceActivityTimelineReturn {
  points: ResourceActivityChartPoint[];
  total: number;
  period: ResourceActivityPeriodKey;
  periodLabel: string;
  setPeriod: (period: ResourceActivityPeriodKey) => void;
  isLoading: boolean;
}

export function useResourceActivityTimeline(
  initialPeriod: ResourceActivityPeriodKey = "last7days",
  // Data de início real do evento — usada só pelo período "all". Se omitida,
  // cai pro registro de atividade mais antigo disponível (aproximação
  // razoável enquanto não conectamos ao AcademicEvent.createdAt real).
  eventStartAt?: string,
): UseResourceActivityTimelineReturn {
  const [period, setPeriod] =
    useState<ResourceActivityPeriodKey>(initialPeriod);
  const [isLoading] = useState(false);

  const resolvedEventStartAt = useMemo(() => {
    if (eventStartAt) return eventStartAt;
    const earliest = resourceActivityRecordsMock.reduce<string | null>(
      (min, r) => {
        if (!min || r.occurredAt < min) return r.occurredAt;
        return min;
      },
      null,
    );
    return earliest ?? new Date().toISOString();
  }, [eventStartAt]);

  // Substituir por: GET /events/:id/resource-activity?period=... quando
  // o backend existir. Por ora a "requisição" é síncrona (mock em memória),
  // então não há necessidade real de loading/cache — mantido como stub caso
  // isso mude.
  const records: ResourceActivityEvent[] = resourceActivityRecordsMock;

  const points = useMemo(
    () =>
      groupResourceActivityByPeriod(records, period, {
        eventStartAt: resolvedEventStartAt,
      }),
    [records, period, resolvedEventStartAt],
  );

  const total = useMemo(
    () => points.reduce((sum, p) => sum + p.count, 0),
    [points],
  );

  const handleSetPeriod = useCallback((next: ResourceActivityPeriodKey) => {
    setPeriod(next);
  }, []);

  return {
    points,
    total,
    period,
    periodLabel: RESOURCE_ACTIVITY_PERIOD_TOTAL_LABEL[period],
    setPeriod: handleSetPeriod,
    isLoading,
  };
}
