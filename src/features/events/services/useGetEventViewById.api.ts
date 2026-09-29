import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { EventViewData } from "@/features/events/types/event.view.types";
import type { UseQueryResult } from "@tanstack/react-query";

interface EventViewApiResponse {
  success: boolean;
  data: EventViewData;
  message: string;
  type: string;
}

export interface UseGetEventViewByIdParams {
  id: string | null;
  enabled?: boolean;
}

export function useGetEventViewById({
  id,
  enabled = true,
}: UseGetEventViewByIdParams): UseQueryResult<EventViewApiResponse, Error> {
  return useRequestQuery<EventViewApiResponse>(
    ["events", "view", id ?? ""],
    {
      endpoint: EVENT_ENDPOINTS.VIEW_BY_ID(id ?? ""),
    },
    {
      enabled: !!id && enabled,
      staleTime: 1000 * 60 * 2,
      retry: 2,
    },
  );
}
