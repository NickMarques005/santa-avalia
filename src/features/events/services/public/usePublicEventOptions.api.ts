import { useQuery, keepPreviousData, UseQueryResult } from "@tanstack/react-query";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PUBLIC_EVENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { normalizePublicSearch } from "@/shared/utils/server/publicQuery";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { PaginatedResult } from "@/shared/types/api/pagination.types";
import type { PublicEventOption } from "@/features/events/types/event.public.types";
import { publicEventKeys } from "./publicEvent.keys";

export interface UsePublicEventOptionsParams {
  page?: number;
  limit?: number;
  search?: string;
  enabled?: boolean;
}

// GET public/events/options — alimenta o combobox de eventos do filtro de `/projetos/todos` (só eventos com
// projeto público). Busca server-side (`onSearch` do ComboBox, com debounce na tela).
export function usePublicEventOptions({
  page = 1,
  limit = 20,
  search,
  enabled = true,
}: UsePublicEventOptionsParams = {}): UseQueryResult<PaginatedResult<PublicEventOption>, Error> {
  const { viewer, ready } = usePublicQueryScope();
  const normalizedSearch = normalizePublicSearch(search);

  const key = publicEventKeys.options({ page, limit, search: normalizedSearch ?? null }, viewer);

  return useQuery<PaginatedResult<PublicEventOption>, Error>({
    queryKey: key,
    queryFn: () =>
      fetchPagination<PublicEventOption>({
        endpoint: PUBLIC_EVENT_ENDPOINTS.OPTIONS,
        query: { page, limit, search: normalizedSearch },
      }),
    placeholderData: keepPreviousData,
    enabled: ready && enabled,
    staleTime: 1000 * 60 * 2,
    retry: shouldRetryPublicRequest,
  });
}

export default usePublicEventOptions;
