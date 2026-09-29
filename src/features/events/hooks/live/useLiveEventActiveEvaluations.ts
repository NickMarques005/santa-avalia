import { useQuery } from "@tanstack/react-query";
import { fetchLiveEventActiveEvaluations } from "@/features/events/mocks/live";

export function useLiveEventActiveEvaluations(eventId?: string, opts?: { limit?: number }) {
  const limit = opts?.limit;

  const query = useQuery({
    queryKey: ["events", "live", eventId, "active-evaluations", limit ?? "all"],
    queryFn: () => fetchLiveEventActiveEvaluations(eventId as string, { limit }),
    enabled: !!eventId,
  });

  return {
    activeEvaluations: query.data ?? [],
    isLoading: query.isLoading,
  };
}
