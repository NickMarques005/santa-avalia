import { useQuery } from "@tanstack/react-query";
import type { EventActivityScope } from "@/features/activities/types/activity.types";
import { fetchEventActivitiesPage } from "@/features/activities/services/helpers/fetchEventActivitiesPage.helper.api";
import { liveEventKey } from "@/features/events/services/live";

// Últimas atividades do evento para o painel do live — reaproveita o feed paginado do evento
// (`GET events/:id/activities`), só a 1ª página. Fica sob `liveEventKey` para um `event:update` do
// socket poder invalidar junto com o resto do live.
export function useLiveEventActivities(eventId?: string, opts?: { scope?: EventActivityScope; limit?: number }) {
  const { scope, limit = 5 } = opts ?? {};

  const query = useQuery({
    queryKey: [...liveEventKey(eventId ?? ""), "activities", scope ?? "all", limit],
    queryFn: () =>
      fetchEventActivitiesPage({ eventId: eventId as string, pageParam: 1, limit, extraQuery: { scope } }),
    enabled: !!eventId,
  });

  return {
    activities: query.data?.data ?? [],
    isLoading: query.isLoading,
  };
}
