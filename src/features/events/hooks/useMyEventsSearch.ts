import { useEffect, useMemo, useState } from "react";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import {
  EventCompactItem,
  mapMyEventItemToCompact,
} from "@/features/events/types/event-compact-item.types";

// Mesmo formato de useDisciplineTemplatesSearch (busca debounced + infinite
// query achatada) — usado pelo picker de "meus eventos" (ex:
// AddTemplateToEventsFloatingPanel).
export function useMyEventsSearch({
  initialSearch = "",
  limit = 12,
  enabled = true,
  debounceMs = 500,
}: {
  initialSearch?: string;
  limit?: number;
  enabled?: boolean;
  debounceMs?: number;
} = {}) {
  const [search, setSearch] = useState(initialSearch);
  const [debounced, setDebounced] = useState(search);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), debounceMs);
    return () => clearTimeout(t);
  }, [search, debounceMs]);

  const query = useGetMyEvents({ search: debounced, limit, enabled });

  const events = useMemo<EventCompactItem[]>(
    () =>
      (query.data?.pages.flatMap((p) => p.data ?? []) ?? []).map(
        mapMyEventItemToCompact,
      ),
    [query.data],
  );

  return {
    events,
    search,
    setSearch,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage ?? query.isFetching,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    refetch: query.refetch,
  };
}

export default useMyEventsSearch;
