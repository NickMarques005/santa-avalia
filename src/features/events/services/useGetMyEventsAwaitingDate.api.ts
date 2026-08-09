import {
  MyEventItem,
  MyEventsAwaitingDateMeta,
} from "@/features/events/types/event.item.types";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { Response } from "@/shared/types/api/response.types";

interface AwaitingDatePayload {
  data: MyEventItem[];
  meta: MyEventsAwaitingDateMeta;
}

interface UseGetMyEventsAwaitingDateArgs {
  search?: string;
  enabled?: boolean;
}

export function useGetMyEventsAwaitingDate({
  search,
  enabled = true,
}: UseGetMyEventsAwaitingDateArgs = {}) {
  return useRequestQuery<Response<AwaitingDatePayload>>(
    ["events", "me", "awaiting-date", search ?? null],
    {
      endpoint: EVENT_ENDPOINTS.GET_MY_EVENTS_AWAITING_DATE,
      method: "GET",
      queryParams: { search },
    },
    { enabled, staleTime: 1000 * 60 * 2 },
  );
}
