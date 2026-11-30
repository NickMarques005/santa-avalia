import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_SESSION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  EventSession,
  EventSessionListMeta,
} from "@/features/events/subfeatures/edit/types/session/event-session.types";

export interface UseListEventSessionsParams {
  eventId: string | null;
  page?: number;
  limit?: number;
  enabled?: boolean;
  // true = só desatualizadas; false = só as atuais; ausente = todas. Filtro
  // server-side — busca/status da página são client-side só na página atual,
  // então "só desatualizadas" não pode depender deles (ficaria incompleto
  // entre páginas).
  orphaned?: boolean;
  // Busca server-side (título/descrição/local) — usada pelo seletor de
  // destino do "sincronizar", que precisa enxergar além da página atual.
  search?: string;
}

// GET events/:eventId/sessions — paginado 20/página por padrão (RDN — ver
// progress/RDN-3H-event-sessions.md). Usado diretamente pelo board/lista de
// Sessões (useSessionsPageData) para renderizar só a página atual como
// colunas/linhas — sem agregar todas as páginas do backend de uma vez.
// `meta.counts` traz as contagens do evento inteiro (inclui `orphaned`).
export function useListEventSessions({
  eventId,
  page = 1,
  limit = 20,
  enabled = true,
  orphaned,
  search,
}: UseListEventSessionsParams): UseQueryResult<
  PaginatedResult<EventSession, EventSessionListMeta>,
  Error
> {
  const key = ["events", eventId ?? "", "sessions", { page, limit, orphaned, search }] as const;

  return useQuery<PaginatedResult<EventSession, EventSessionListMeta>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<EventSession, EventSessionListMeta>({
        endpoint: EVENT_SESSION_ENDPOINTS.LIST(eventId ?? ""),
        query: {
          page,
          limit,
          ...(orphaned !== undefined ? { orphaned } : {}),
          ...(search ? { search } : {}),
        },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useListEventSessions;
