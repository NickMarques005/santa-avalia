import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { EventProgressData } from "@/features/events/types/event-task.types";
import type { UseQueryResult } from "@tanstack/react-query";

export interface EventProgressApiResponse {
  success: boolean;
  data: EventProgressData;
  message: string;
  type: string;
}

export interface UseGetEventProgressParams {
  id: string | null;
  enabled?: boolean;
}

export function useGetEventProgress({
  id,
  enabled = true,
}: UseGetEventProgressParams): UseQueryResult<EventProgressApiResponse, Error> {
  return useRequestQuery<EventProgressApiResponse>(
    ["events", "progress", id ?? ""],
    {
      endpoint: EVENT_ENDPOINTS.PROGRESS(id ?? ""),
    },
    {
      enabled: !!id && enabled,
      staleTime: 1000 * 60 * 2,
      retry: 2,
    },
  );
}
