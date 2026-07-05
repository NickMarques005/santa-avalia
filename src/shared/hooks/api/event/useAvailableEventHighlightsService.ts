import { AvailableEventsHeaderHighlights } from "@/features/events/pages/view/AvailableEventsPage/types/availableEventsHighlights.types";
import { useGetAvailableEventsHighlights } from "@/resources/api/services/event/useGetAvailableEventHighlights.api";


export function useAvailableEventsHighlightsService({
  enabled = true,
}: { enabled?: boolean } = {}) {
  const query = useGetAvailableEventsHighlights({ enabled });

  return {
    highlights: (query.data?.data ??
      null) as AvailableEventsHeaderHighlights | null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    query,
  };
}
