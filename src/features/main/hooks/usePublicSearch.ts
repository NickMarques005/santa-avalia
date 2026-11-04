import { keepPreviousData, type UseQueryResult } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { PUBLIC_SEARCH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { usePublicQueryScope } from "@/shared/hooks/api/usePublicQueryScope";
import { normalizePublicSearch } from "@/shared/utils/server/publicQuery";
import { shouldRetryPublicRequest } from "@/shared/utils/server/publicRequestError";
import type { Response } from "@/shared/types/api/response.types";
import type { PublicSearchResult } from "@/features/main/types/publicSearch.types";

export const PUBLIC_SEARCH_MIN_CHARS = 2;

// GET public/search — busca do header para o visitante. O debounce é de quem chama; abaixo do mínimo a query fica desligada.
export function usePublicSearch(
  q: string,
  limit = 5,
): UseQueryResult<PublicSearchResult | undefined, Error> {
  const { viewer, ready } = usePublicQueryScope();
  const search = normalizePublicSearch(q) ?? "";

  return useRequestQuery<Response<PublicSearchResult>, PublicSearchResult | undefined>(
    ["public", "search", { q: search, limit }, viewer],
    { endpoint: PUBLIC_SEARCH_ENDPOINTS.SEARCH, queryParams: { q: search, limit } },
    {
      enabled: ready && search.length >= PUBLIC_SEARCH_MIN_CHARS,
      placeholderData: keepPreviousData,
      staleTime: 1000 * 60,
      retry: shouldRetryPublicRequest,
      refetchOnWindowFocus: false,
      select: (res) => res.data,
    },
  );
}

export default usePublicSearch;
