import { keepPreviousData } from "@tanstack/react-query";
import {
  CalendarEventItem,
  MyCalendarEventsMeta,
} from "@/features/events/types/event.item.types";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { Response } from "@/shared/types/api/response.types";
import { PublicationStatusFilter } from "@/features/events/types/event-controls.types";

interface UseGetMyCalendarEventsArgs {
  dateFrom?: string;
  dateTo?: string;
  status?: Exclude<PublicationStatusFilter, "all">;
  search?: string;
  enabled?: boolean;
}

export function useGetMyCalendarEvents({
  dateFrom,
  dateTo,
  status,
  search,
  enabled = true,
}: UseGetMyCalendarEventsArgs) {
  return useRequestQuery<Response<CalendarEventItem[], MyCalendarEventsMeta>>(
    [
      "events",
      "me",
      "calendar",
      dateFrom ?? null,
      dateTo ?? null,
      status ?? null,
      search ?? null,
    ],
    {
      endpoint: EVENT_ENDPOINTS.GET_MY_EVENTS_CALENDAR,
      method: "GET",
      queryParams: { dateFrom, dateTo, status, search },
    },
    {
      enabled: enabled && !!dateFrom && !!dateTo,
      staleTime: 1000 * 60 * 2,
      placeholderData: keepPreviousData,
    },
  );
}
