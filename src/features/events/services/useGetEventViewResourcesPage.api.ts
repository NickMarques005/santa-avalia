import {
  useQuery,
  keepPreviousData,
  UseQueryResult,
} from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type {
  EventCompactResourceItemMap,
  EventCompactResourceType,
} from "@/features/events/types/event.compact.resources.types";

export const EVENT_VIEW_RESOURCES_PAGE_SIZE = 5;

export interface EventViewResourcesPageMeta {
  // O backend devolve a página vazia e `restricted` quando o usuário não tem
  // permissão pra ver o recurso (ex.: visitante de evento público).
  restricted?: boolean;
}

export interface UseGetEventViewResourcesPageParams<
  K extends EventCompactResourceType,
> {
  eventId: string | null;
  type: K;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

// Listagem completa (paginada) de um recurso do resumo da view — o "Ver todos"
// dos cards de Recursos do evento. Acessível a quem abre a view do evento, com
// a mesma régua de permissão do resumo (GET events/:id/view/resources/:type).
export function useGetEventViewResourcesPage<
  K extends EventCompactResourceType,
>({
  eventId,
  type,
  page = 1,
  limit = EVENT_VIEW_RESOURCES_PAGE_SIZE,
  enabled = true,
}: UseGetEventViewResourcesPageParams<K>): UseQueryResult<
  PaginatedResult<EventCompactResourceItemMap[K], EventViewResourcesPageMeta>,
  Error
> {
  return useQuery<
    PaginatedResult<EventCompactResourceItemMap[K], EventViewResourcesPageMeta>,
    Error
  >({
    // aninhada em ["events", "view", id]: invalidar a view invalida as listas
    queryKey: ["events", "view", eventId ?? "", "resources", type, { page, limit }],
    queryFn: () =>
      fetchPagination<
        EventCompactResourceItemMap[K],
        EventViewResourcesPageMeta
      >({
        endpoint: EVENT_ENDPOINTS.VIEW_RESOURCES(eventId ?? "", type),
        query: { page, limit },
      }),
    placeholderData: keepPreviousData,
    enabled: !!eventId && enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}

export default useGetEventViewResourcesPage;
