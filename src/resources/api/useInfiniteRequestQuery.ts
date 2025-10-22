import {
  useInfiniteQuery,
  UseInfiniteQueryResult,
  QueryKey,
  InfiniteData,
} from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";

type FetchPage<T> = (page: number) => Promise<PaginatedResult<T>>;

export interface UseInfiniteRequestQueryOptions<TItem> {
  queryKey: QueryKey;
  fetchPage: FetchPage<TItem>;
  enabled?: boolean;
  initialPageParam?: number;
  staleTime?: number;
}

export function useInfiniteRequestQuery<TItem = unknown>(
  opts: UseInfiniteRequestQueryOptions<TItem>
): UseInfiniteQueryResult<InfiniteData<PaginatedResult<TItem>>, Error> {
  const {
    queryKey,
    fetchPage,
    enabled = true,
    initialPageParam = 1,
    staleTime = 1000 * 60 * 2,
  } = opts;

  return useInfiniteQuery<PaginatedResult<TItem>, Error>({
    queryKey,
    queryFn: async ({ pageParam = initialPageParam }) => {
      return fetchPage(pageParam as number);
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam,
    enabled,
    staleTime,
    retry: 2,
  });
}