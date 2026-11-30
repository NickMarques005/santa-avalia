import { useCallback, useMemo, useState } from "react";
import {
  ResourceActivityChartPoint,
  ResourceActivityPeriodKey,
} from "@/features/events/subfeatures/edit/types/resource/resource-activity.types";
import { RESOURCE_ACTIVITY_PERIOD_TOTAL_LABEL } from "@/features/events/constants/eventResourceActivity.options";
import { groupResourceActivityByPeriod } from "@/features/events/helpers/groupResourceActivityByPeriod";
import { useGetResourceActivityTimeline } from "@/features/activities/services/useGetResourceActivityTimeline.api";

interface UseResourceActivityTimelineReturn {
  points: ResourceActivityChartPoint[];
  total: number;
  period: ResourceActivityPeriodKey;
  periodLabel: string;
  setPeriod: (period: ResourceActivityPeriodKey) => void;
  isLoading: boolean;
}

// GET /events/:id/resource-activity?period=... — lista plana, o backend não
// precisa mais de eventStartAt aproximado pro período "all" (RDN §6).
export function useResourceActivityTimeline(
  eventId: string,
  initialPeriod: ResourceActivityPeriodKey = "last7days",
): UseResourceActivityTimelineReturn {
  const [period, setPeriod] = useState<ResourceActivityPeriodKey>(initialPeriod);

  const { data, isLoading } = useGetResourceActivityTimeline({ eventId, period });
  const records = useMemo(() => data?.records ?? [], [data]);

  // groupResourceActivityByPeriod só usa eventStartAt pra saber onde começar
  // os buckets de "all" — o backend não filtra mais por data nesse período
  // (RDN §6), então basta o registro mais antigo já devolvido, sem precisar
  // de nenhuma aproximação de data de criação do evento.
  const eventStartAt = useMemo(() => {
    if (period !== "all" || records.length === 0) return undefined;
    return records.reduce(
      (min, r) => (r.occurredAt < min ? r.occurredAt : min),
      records[0].occurredAt,
    );
  }, [records, period]);

  const points = useMemo(
    () => groupResourceActivityByPeriod(records, period, { eventStartAt }),
    [records, period, eventStartAt],
  );

  const total = useMemo(() => points.reduce((sum, p) => sum + p.count, 0), [points]);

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
