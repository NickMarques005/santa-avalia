import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { EventViewData } from "@/shared/types/features/event/event.view.types";
import type { UseQueryResult } from "@tanstack/react-query";

interface EventViewApiResponse {
  success: boolean;
  data: EventViewData;
  message: string;
  type: string;
}

export interface UseGetEventViewBySlugParams {
  slug: string | null;
  enabled?: boolean;
}

export function useGetEventViewBySlug({
  slug,
  enabled = true,
}: UseGetEventViewBySlugParams): UseQueryResult<EventViewApiResponse, Error> {
  return useRequestQuery<EventViewApiResponse>(
    ["events", "view", slug ?? ""],
    {
      endpoint: EVENT_ENDPOINTS.VIEW_BY_SLUG(slug ?? ""),
    },
    {
      enabled: !!slug && enabled,
      staleTime: 1000 * 60 * 2,
      retry: 2,
    },
  );
}
