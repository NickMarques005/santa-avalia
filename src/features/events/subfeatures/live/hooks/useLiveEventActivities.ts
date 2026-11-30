import { useQuery } from "@tanstack/react-query";
import type { EventActivityScope } from "@/features/activities/types/activity.types";
import { fetchEventActivitiesPage } from "@/features/activities/services/helpers/fetchEventActivitiesPage.helper.api";
import { liveEventKey } from "@/features/events/subfeatures/live/services";

// Últimas atividades do evento para o painel do live — reaproveita o feed paginado do evento
// (`GET events/:id/activities?feed=live`: só ciclo de vida, sessões e avaliações), só a 1ª página. Fica sob `liveEventKey` para um `event:update` do
// socket poder invalidar junto com o resto do live.
export function useLiveEventActivities(eventId?: string, opts?: { scope?: EventActivityScope; limit?: number }) {
  const { scope, limit = 5 } = opts ?? {};

  const query = useQuery({
    queryKey: [...liveEventKey(eventId ?? ""), "activities", scope ?? "all", limit],
    queryFn: () =>
      fetchEventActivitiesPage({ eventId: eventId as string, pageParam: 1, limit, extraQuery: { scope, feed: "live" } }),
    enabled: !!eventId,
    // As sessões começam/terminam pelo relógio (sem socket): relê a cada minuto, só com a aba visível.
    refetchInterval: 60_000,
  });

  return {
    activities: query.data?.data ?? [],
    isLoading: query.isLoading,
  };
}
