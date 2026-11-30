import { useGetLiveActiveEvaluations } from "@/features/events/subfeatures/live/services";

export function useLiveEventActiveEvaluations(eventId?: string, opts?: { limit?: number }) {
  const query = useGetLiveActiveEvaluations({ eventId, limit: opts?.limit });

  return {
    activeEvaluations: query.data?.data ?? [],
    isLoading: query.isLoading,
  };
}
