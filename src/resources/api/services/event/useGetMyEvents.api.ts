import { useInfiniteQuery } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { fetchEventsPage } from "./helpers/fetchEventsPage.helper.api";

const DEFAULT_LIMIT = 10;

interface UseGetMyEventsArgs {
  username?: string;
  limit?: number;
  enabled?: boolean;
  sort?: string;
  status?: string | string[];
}

export function useGetMyEvents({
  username,
  sort,
  status,
  limit = DEFAULT_LIMIT,
  enabled = true,
}: UseGetMyEventsArgs) {
  // Normalizado status para a chave do query (string) — arrays viram csv via join(',').
  // Isso mantém a queryKey simples e estável.
  const statusKey =
    status === undefined ? undefined : Array.isArray(status) ? status.join(",") : status;

  const key = ["events", "my", username ?? "self", limit, sort ?? null, statusKey ?? null] as const;

  return useInfiniteQuery<PaginatedResult<AcademicEvent>, Error>({
    queryKey: key,
    queryFn: async ({ pageParam }) => {
      const page = typeof pageParam === "number" ? pageParam : Number(pageParam) || 1;

      return fetchEventsPage({
        scope: "my",
        pageParam: page,
        limit,
        extraQuery: {
          username: username ?? undefined,
          sort: sort ?? undefined,
          status: status ?? undefined, // string | string[] | undefined
        },
      });
    },
    getNextPageParam: (last) => last.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
}
