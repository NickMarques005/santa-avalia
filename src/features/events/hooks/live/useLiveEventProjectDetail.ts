import { useQuery } from "@tanstack/react-query";
import { fetchLiveEventProjectById } from "@/features/events/mocks/live";

export function useLiveEventProjectDetail(eventId?: string, projectId?: string) {
  const query = useQuery({
    queryKey: ["events", "live", eventId, "projects", projectId],
    queryFn: () => fetchLiveEventProjectById(eventId as string, projectId as string),
    enabled: !!eventId && !!projectId,
  });

  return {
    project: query.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
