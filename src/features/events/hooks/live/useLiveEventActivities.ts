import { useQuery } from "@tanstack/react-query";
import type { EventActivityScope } from "@/features/activities/types/activity.types";
import { fetchLiveEventActivities } from "@/features/events/mocks/live";

export function useLiveEventActivities(eventId?: string, opts?: { scope?: EventActivityScope; limit?: number }) {
  const { scope, limit = 5 } = opts ?? {};

  const query = useQuery({
    queryKey: ["events", "live", eventId, "activities", scope ?? "all", limit],
    queryFn: () => fetchLiveEventActivities(eventId as string, { scope, limit }),
    enabled: !!eventId,
  });

  return {
    activities: query.data ?? [],
    isLoading: query.isLoading,
  };
}
