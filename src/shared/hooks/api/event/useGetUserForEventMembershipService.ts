// src/features/events/hooks/useGetUsersForMembershipService.ts
import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { USER_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { AppUser } from "@/features/user/types/user.types";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { useGetCollaborators } from "@/resources/api/services/user/useGetCollaborators.api";

type UseGetUsersForMembershipServiceOpts = {
  initialSearch?: string;
  limit?: number;
  enabled?: boolean;
  debounceMs?: number;
};

export function useGetUsersForMembershipService({
  initialSearch = "",
  limit = 10,
  enabled = true,
  debounceMs = 200,
}: UseGetUsersForMembershipServiceOpts = {}) {
  const queryClient = useQueryClient();

  // controle de busca local e debounce (pode ser usado por UIs que querem mudar search)
  const [search, setSearch] = useState(initialSearch);
  const [debounced, setDebounced] = useState(initialSearch);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), debounceMs);
    return () => clearTimeout(t);
  }, [search, debounceMs]);

  // hook reativo (usado por componentes que precisam de flags / fetchNextPage)
  const collaboratorsQuery = useGetCollaborators({
    search: debounced,
    limit,
    enabled: enabled && debounced.trim().length > 0,
  });

  // expoe um último resultado derivado (pages -> items)
  const lastResult = useMemo<AppUser[]>(() => {
    if (!collaboratorsQuery.data) return [];
    return collaboratorsQuery.data.pages.flatMap((p: PaginatedResult<AppUser>) => p.data ?? []);
  }, [collaboratorsQuery.data]);

  // searchFn que o AddMembersSection pode chamar diretamente (retorna Promise<AppUser[]>)
  // usa queryClient.fetchInfiniteQuery pra aproveitar o cache do react-query
  const searchFn = useCallback(
    async (q: string): Promise<AppUser[]> => {
      const qTrim = (q || "").trim();
      if (qTrim.length === 0) return [];

      const key = ["collaborators", qTrim, limit] as const;

      try {
        const result = await queryClient.fetchInfiniteQuery({
          queryKey: key as readonly unknown[],
          // queryFn replica a implementação do useGetCollaborators (fetchPagination)
          queryFn: async ({ pageParam = 1 }) => {
            return fetchPagination<AppUser>({
              endpoint: USER_ENDPOINTS.GET_COLLABORATORS,
              query: {
                page: pageParam,
                limit,
                search: qTrim,
              },
            }) as Promise<PaginatedResult<AppUser>>;
          },
          getNextPageParam: (lastPage: PaginatedResult<AppUser>) => (lastPage.nextPage as number | undefined) ?? undefined,
          initialPageParam: 1,
        });

        // extraímos items das páginas
        const pages = result?.pages ?? [];
        const items = pages.flatMap((p: PaginatedResult<AppUser>) => p.data ?? []);
        return items;
      } catch (err) {
        console.error("searchFn(fetchInfiniteQuery) failed", err);
        return [];
      }
    },
    [queryClient, limit]
  );

  // helpers de paginação/flags
  const fetchNextPage = collaboratorsQuery.fetchNextPage;
  const hasNextPage = collaboratorsQuery.hasNextPage ?? false;
  const isFetchingNextPage = collaboratorsQuery.isFetchingNextPage ?? false;
  const isLoading = collaboratorsQuery.isLoading;

  const clearCacheForSearch = useCallback(
    (q?: string) => {
      const key = ["collaborators", (q ?? debounced), limit] as const;
      queryClient.removeQueries({ queryKey: key });
    },
    [queryClient, debounced, limit]
  );

  return {
    // controls
    search,
    setSearch,

    // requisição
    searchFn,

    // last/cached result para debounced query
    lastResult,

    // flags & paginação
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,

    // utility
    clearCacheForSearch,
  };
}

export default useGetUsersForMembershipService;