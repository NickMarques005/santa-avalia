import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { normalizePublicSearch } from "@/shared/utils/server/publicQuery";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { PublicEventItem } from "@/features/events/types/event.public.types";
import type {
  EventSortType,
  PublicEventStatusFilter,
} from "@/features/events/types/event-controls.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UsePublicEventsListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: PublicEventStatusFilter;
  sort?: EventSortType;
  enabled?: boolean;
}

// GET public/events — "Explorar eventos". Paginação server-side (uma página por vez); busca sem acento é do
// backend. Sem `sort` a API usa `eventDate` (em andamento → próximos → encerrados).
export function usePublicEventsList({
  page = 1,
  limit = 20,
  search,
  status,
  sort,
  enabled = true,
}: UsePublicEventsListParams = {}): UseQueryResult<PaginatedResult<PublicEventItem>, Error> {
  const { viewer, ready } = usePublicQueryScope();
  const normalizedSearch = normalizePublicSearch(search);
  const normalizedStatus = status && status !== "all" ? status : undefined;

  const key = publicEventKeys.list(
    {
      page,
      limit,
      search: normalizedSearch ?? null,
      status: normalizedStatus ?? null,
      sort: sort ?? null,
    },
    viewer,
  );

  return useQuery<PaginatedResult<PublicEventItem>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<PublicEventItem>({
        endpoint: PUBLIC_EVENT_ENDPOINTS.LIST,
        query: {
          page,
          limit,
          search: normalizedSearch,
          status: normalizedStatus,
          sort: sort ?? undefined,
        },
      }),
    // Mantém a página anterior enquanto a nova carrega (trocar filtro/página não volta ao skeleton).
    placeholderData: keepPreviousData,
    enabled: ready && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicEventsList;
