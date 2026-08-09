import { useCallback, useMemo, useRef, useState } from "react";
import { useGetMyCalendarEvents } from "@/resources/api/services/event/useGetMyCalendarEvents.api";
import { useGetMyEventsAwaitingDate } from "@/resources/api/services/event/useGetMyEventsAwaitingDate.api";
import { PublicationStatusFilter } from "@/features/events/types/event-controls.types";
import { MyEventLifecycleCounts } from "@/features/events/types/event.item.types";

interface UseMyCalendarEventsServiceOpts {
  status?: Exclude<PublicationStatusFilter, "all">;
  search?: string;
  enabled?: boolean;
}

export function useMyCalendarEventsService({
  status,
  search,
  enabled = true,
}: UseMyCalendarEventsServiceOpts = {}) {
  const [range, setRange] = useState<{
    dateFrom: string;
    dateTo: string;
  } | null>(null);

  const calendarQuery = useGetMyCalendarEvents({
    dateFrom: range?.dateFrom,
    dateTo: range?.dateTo,
    status,
    search,
    enabled: enabled && !!range,
  });

  const awaitingDateQuery = useGetMyEventsAwaitingDate({ search, enabled });

  // Chamado pelo MyEventsCalendar (datesSet) a cada troca de mês
  const setVisibleRange = useCallback((dateFrom: string, dateTo: string) => {
    setRange((prev) =>
      prev && prev.dateFrom === dateFrom && prev.dateTo === dateTo
        ? prev
        : { dateFrom, dateTo },
    );
  }, []);

  const calendarEvents = useMemo(
    () => (calendarQuery.data?.success ? (calendarQuery.data.data ?? []) : []),
    [calendarQuery.data],
  );

  const rawLifecycleCounts = calendarQuery.data?.success
    ? calendarQuery.data.meta?.counts
    : undefined;

  // Persiste os counts anteriores enquanto novos dados carregam.
  // Evita que os tabs de status fiquem sem contagem durante troca de mês/filtro.
  const lifecycleCountsRef = useRef<MyEventLifecycleCounts | undefined>(
    undefined,
  );
  if (rawLifecycleCounts !== undefined) {
    lifecycleCountsRef.current = rawLifecycleCounts;
  }
  const lifecycleCounts = rawLifecycleCounts ?? lifecycleCountsRef.current;

  const awaitingDatePayload = awaitingDateQuery.data?.success
    ? awaitingDateQuery.data.data
    : undefined;

  return {
    calendarEvents,
    lifecycleCounts,
    isCalendarLoading: calendarQuery.isLoading,
    isCalendarFetching: calendarQuery.isFetching,
    awaitingDateEvents: awaitingDatePayload?.data ?? [],
    awaitingDateMeta: awaitingDatePayload?.meta,
    isAwaitingDateLoading: awaitingDateQuery.isLoading,
    setVisibleRange,
    refetch: () => {
      calendarQuery.refetch();
      awaitingDateQuery.refetch();
    },
  };
}
