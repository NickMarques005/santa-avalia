import { useGetLiveActiveEvaluations } from "@/features/events/services/live";

export function useLiveEventActiveEvaluations(eventId?: string, opts?: { limit?: number }) {
  const query = useGetLiveActiveEvaluations({ eventId, limit: opts?.limit });

  return {
    activeEvaluations: query.data?.data ?? [],
    isLoading: query.isLoading,
  };
}
