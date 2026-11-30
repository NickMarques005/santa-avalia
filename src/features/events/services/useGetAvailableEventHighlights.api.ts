import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { UseQueryResult } from "@tanstack/react-query";
import type { Response } from "@/shared/types/api/response.types";
import { AvailableEventsHeaderHighlights } from "@/features/events/subfeatures/view/pages/AvailableEventsPage/types/availableEventsHighlights.types";

export function useGetAvailableEventsHighlights({
  enabled = true,
}: { enabled?: boolean } = {}): UseQueryResult<
  Response<AvailableEventsHeaderHighlights>,
  Error
> {
  return useRequestQuery<Response<AvailableEventsHeaderHighlights>>(
    ["events", "available", "highlights"],
    {
      endpoint: EVENT_ENDPOINTS.AVAILABLE_HIGHLIGHTS,
    },
    {
      enabled,
      // Highlights são stats globais — mudam com menos frequência que a listagem
      staleTime: 1000 * 60 * 5,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  );
}