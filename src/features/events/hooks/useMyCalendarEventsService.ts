import { useCallback, useMemo, useState } from "react";
import { useRetainedValue } from "@/shared/hooks/data/useRetainedValue";
import { useGetMyCalendarEvents } from "@/features/events/services/useGetMyCalendarEvents.api";
import { useGetMyEventsAwaitingDate } from "@/features/events/services/useGetMyEventsAwaitingDate.api";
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

  // Mantém as contagens anteriores durante a troca de mês/filtro.
  const lifecycleCounts = useRetainedValue<MyEventLifecycleCounts>(
    calendarQuery.data?.success ? calendarQuery.data.meta?.counts : undefined,
  );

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
