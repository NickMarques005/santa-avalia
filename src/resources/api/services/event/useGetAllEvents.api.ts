import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { fetchEventsPage } from "./helpers/fetchEventsPage.helper.api";

const DEFAULT_LIMIT = 10;

export function useGetAllEvents({
  limit = DEFAULT_LIMIT,
  enabled = true,
}: {
  limit?: number;
  enabled?: boolean;
} = {}) {
  const key = ["events", "all", limit];

  return useInfiniteQuery<
    PaginatedResult<AcademicEvent>, // tipo retornado pela queryFn
    Error                          // tipo do erro
  >({
    queryKey: key,
    queryFn: async ({ pageParam }) => {
      const page = (typeof pageParam === "number" ? pageParam : Number(pageParam) || 1);
      return fetchEventsPage("all", page, limit);
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}