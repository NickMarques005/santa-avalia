import { useCallback, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { PaginatedResult } from "@/shared/types/api/pagination.types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { useGetMyEvents } from "@/resources/api/services/event/useGetMyEvents.api";
import { fetchEventsPage } from "@/resources/api/services/event/helpers/fetchEventsPage.helper.api";

type UseMyEventsServiceOpts = {
  username?: string;
  limit?: number;
  enabled?: boolean;
  debounceMs?: number;
  sort?: string;
  status?: string | string[];
};

function shallowEqualEvent(a?: AcademicEvent, b?: AcademicEvent) {
  if (!a || !b) return false;
  return a.id === b.id && a.name === b.name && a.period?.startDate === b.period?.startDate && a.updatedAt === b.updatedAt;
}

function flattenPages(pages?: PaginatedResult<AcademicEvent>[]) {
  return pages?.flatMap((p) => p.data ?? []) ?? [];
}

const canonicalKey = (event: AcademicEvent): string | null => {
  if (event.id) return `id:${String(event.id)}`;
  if (event.name) return `name:${String(event.name).toLowerCase()}`;
  return null;
};

export function useMyEventsService({
  username,
  limit = 10,
  enabled = true,
  sort,
  status
}: UseMyEventsServiceOpts = {}) {
  const queryClient = useQueryClient();

  const eventsQuery = useGetMyEvents({ username, limit, enabled, sort, status });

  const eventsMap = useRef<Map<string, AcademicEvent>>(new Map());
  const [events, setEvents] = useState<AcademicEvent[]>([]);

  const buildStableFromIncoming = useCallback((incoming: AcademicEvent[]) => {
    const map = eventsMap.current;
    const result: AcademicEvent[] = [];

    for (const ev of incoming) {
      const key = canonicalKey(ev);
      if (!key) continue;
      const existing = map.get(key);
      if (existing && shallowEqualEvent(existing, ev)) {
        result.push(existing);
      } else {
        map.set(key, ev);
        result.push(ev);
      }
    }
    return result;
  }, []);

  useEffect(() => {
    const incoming = flattenPages(eventsQuery.data?.pages);
    if (incoming.length === 0 && eventsQuery.isFetching) return;

    eventsMap.current = new Map(eventsMap.current);
    const arr = buildStableFromIncoming(incoming);
    setEvents(arr);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventsQuery.data?.pages, eventsQuery.isFetching]);

  const reset = useCallback(() => {
    eventsMap.current.clear();
    setEvents([]);
    eventsQuery.refetch();
  }, [eventsQuery]);

  const searchFn = useCallback(
    async (search: string): Promise<AcademicEvent[]> => {
      const q = (search || "").trim();
      if (!q) return [];
      try {
        const result = await queryClient.fetchInfiniteQuery({
          queryKey: ["events", "my", "search", q, limit, sort ?? null, Array.isArray(status) ? status.join(",") : status ?? null],
          queryFn: async ({ pageParam = 1 }) => {
            return fetchEventsPage({
              scope: "my",
              pageParam: Number(pageParam || 1),
              limit,
              extraQuery: {
                username: username ?? undefined,
                search: q,
                sort: sort ?? undefined,
                status: status ?? undefined,
              },
            });
          },
          getNextPageParam: (lastPage: PaginatedResult<AcademicEvent>) => lastPage.nextPage,
          initialPageParam: 1,
        });
        const pages = result?.pages ?? [];
        return pages.flatMap((p) => p.data ?? []);
      } catch (err) {
        console.error("Erro na busca de meus eventos: ", err);
        return [];
      }
    },
    [queryClient, username, limit, sort, status]
  );

  return {
    // derived list
    events,
    // pagination controls
    fetchNextPage: eventsQuery.fetchNextPage,
    hasNextPage: Boolean(eventsQuery.hasNextPage),
    isFetchingNextPage: eventsQuery.isFetchingNextPage,
    refetch: eventsQuery.refetch,
    isLoading: eventsQuery.isLoading,
    isFetching: eventsQuery.isFetching,
    query: eventsQuery,
    // utils
    reset,
    searchFn,
  };
}