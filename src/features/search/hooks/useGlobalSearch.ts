import { keepPreviousData } from "@tanstack/react-query";
import { useRequestQuery } from "@/resources/api/useRequestQuery";
import { SEARCH_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { Response } from "@/shared/types/api/response.types";
import type { GlobalSearchResult } from "../types/globalSearch.types";

export const GLOBAL_SEARCH_MIN_CHARS = 2;

// GET search — busca do header logado. O debounce é de quem chama; abaixo do mínimo a query fica desligada.
export function useGlobalSearch(q: string, limit = 5) {
  return useRequestQuery<Response<GlobalSearchResult>, GlobalSearchResult | undefined>(
    ["search", { q, limit }],
    { endpoint: SEARCH_ENDPOINTS.SEARCH, queryParams: { q, limit } },
    {
      enabled: q.length >= GLOBAL_SEARCH_MIN_CHARS,
      placeholderData: keepPreviousData,
      staleTime: 1000 * 30,
      refetchOnWindowFocus: false,
      select: (res) => res.data,
    },
  );
}

export default useGlobalSearch;
