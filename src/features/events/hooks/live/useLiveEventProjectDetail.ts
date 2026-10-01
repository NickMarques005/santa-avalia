import { useGetLiveProject } from "@/features/events/services/live";

export function useLiveEventProjectDetail(eventId?: string, projectId?: string) {
  const query = useGetLiveProject({ eventId, projectId });

  return {
    project: query.data?.data ?? null,
    isLoading: query.isLoading,
    isError: query.isError,
  };
}
