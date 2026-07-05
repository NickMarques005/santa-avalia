import { useCallback, useMemo, useState } from "react";
import { useGetMyCalendarEvents } from "@/resources/api/services/event/useGetMyCalendarEvents.api";
import { useGetMyEventsAwaitingDate } from "@/resources/api/services/event/useGetMyEventsAwaitingDate.api";

interface UseMyCalendarEventsServiceOpts {
  status?: "published" | "draft";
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

  

  const awaitingDatePayload = awaitingDateQuery.data?.success
    ? awaitingDateQuery.data.data
    : undefined;

  return {
    calendarEvents,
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
