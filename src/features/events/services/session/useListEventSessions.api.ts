import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { EventSession } from "@/features/events/types/edit/session/event-session.types";

export interface UseListEventSessionsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

// GET events/:eventId/sessions — paginado 20/página por padrão (RDN — ver
// progress/RDN-3H-event-sessions.md). Usado diretamente pelo board/lista de
// Sessões (useSessionsPageData) para renderizar só a página atual como
// colunas/linhas — sem agregar todas as páginas do backend de uma vez.
export function useListEventSessions({
  eventId,
  page = 1,
  limit = 20,
  enabled = true,
}: UseListEventSessionsParams): UseQueryResult<PaginatedResult<EventSession>, Error> {
  const key = ["events", eventId ?? "", "sessions", { page, limit }] as const;

  return useQuery<PaginatedResult<EventSession>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EventSession>({
        endpoint: EVENT_SESSION_ENDPOINTS.LIST(eventId ?? ""),
        query: { page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventSessions;
