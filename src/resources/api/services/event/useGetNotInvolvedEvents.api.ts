import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { fetchEventsPage } from "./helpers/fetchEventsPage.helper.api";

const DEFAULT_LIMIT = 10;

export function useGetNotInvolvedEvents({
  username,
  limit = DEFAULT_LIMIT,
  enabled = true,
}: {
  username?: string;
  limit?: number;
  enabled?: boolean;
} = {}) {
  const key = ["events", "not-involved", username ?? "self", limit];

  return useInfiniteQuery<PaginatedResult<AcademicEvent>, Error>({
    queryKey: key,
    queryFn: async ({ pageParam }) => {
      const page = typeof pageParam === "number" ? pageParam : Number(pageParam) || 1;
      return fetchEventsPage("not-involved", page, limit, username ? { username } : undefined);
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
