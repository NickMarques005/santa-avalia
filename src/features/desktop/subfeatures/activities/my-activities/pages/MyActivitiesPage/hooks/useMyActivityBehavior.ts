import { useEffect, useMemo, useState, useCallback } from "react";
import { Activity } from "@/features/activities/types/activity.types";

interface UseMyActivityBehaviorOptions {
  pageSize?: number;
  debounceMs?: number;
}

export function useMyActivityBehavior(
  source: Activity[],
  { pageSize = 20, debounceMs = 300 }: UseMyActivityBehaviorOptions = {},
) {
  const [localActivities, setLocalActivities] = useState<Activity[]>(source);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), debounceMs);
    return () => clearTimeout(t);
  }, [search, debounceMs]);

  const onSearchChange = useCallback((value: string) => setSearch(value), []);

  const resetPagination = useCallback(
    () => setVisibleCount(pageSize),
    [pageSize],
  );

  const refreshActivities = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // TODO: substituir por chamada real ao backend (ex: fetchMyActivityFeed())
      await new Promise((r) => setTimeout(r, 400));
      setLocalActivities(source);
      resetPagination();
    } finally {
      setIsRefreshing(false);
    }
  }, [source, resetPagination]);

  const loadMore = useCallback(() => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((v) => v + pageSize);
      setIsLoadingMore(false);
    }, 200);
  }, [pageSize]);

  return useMemo(
    () => ({
      localActivities,
      isRefreshing,
      isLoadingMore,
      visibleCount,
      search,
      debouncedSearch,
      onSearchChange,
      refreshActivities,
      loadMore,
      resetPagination,
    }),
    [
      localActivities,
      isRefreshing,
      isLoadingMore,
      visibleCount,
      search,
      debouncedSearch,
      onSearchChange,
      refreshActivities,
      loadMore,
      resetPagination,
    ],
  );
}
