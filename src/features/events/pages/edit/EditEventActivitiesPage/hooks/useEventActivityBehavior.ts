import { useCallback, useState } from "react";
import { EventActivity } from "@/features/activities/types/activity.types";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";

interface UseEventActivityDataOptions {
  pageSize?: number;
}

export function useEventActivityBehavior(
  initialActivities: EventActivity[],
  options: UseEventActivityDataOptions = {},
) {
  const { pageSize = 20 } = options;

  const [localActivities, setLocalActivities] = useState<EventActivity[]>(initialActivities);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const { search, debouncedSearch, onSearchChange, clearSearch } = useSearchInput({
    debounceMs: 300,
    minLength: 1,
  });

  const refreshActivities = useCallback(async () => {
    setIsRefreshing(true);
    // TODO: trocar por chamada real à API de atividades do evento
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLocalActivities(initialActivities);
    setVisibleCount(pageSize);
    setIsRefreshing(false);
  }, [initialActivities, pageSize]);

  const loadMore = useCallback(async () => {
    setIsLoadingMore(true);
    // TODO: trocar pela próxima página via API (cursor/offset)
    await new Promise((resolve) => setTimeout(resolve, 500));
    setVisibleCount((prev) => prev + pageSize);
    setIsLoadingMore(false);
  }, [pageSize]);

  const resetPagination = useCallback(() => setVisibleCount(pageSize), [pageSize]);

  const markLocalAsRead = useCallback((activityId: string) => {
    setLocalActivities((prev) =>
      prev.map((a) => (a.id === activityId ? { ...a, isRead: true } : a)),
    );
    // TODO: chamada API
  }, []);

  const markAllLocalAsRead = useCallback(() => {
    setLocalActivities((prev) => prev.map((a) => ({ ...a, isRead: true })));
    // TODO: chamada API
  }, []);

  const hideLocalActivity = useCallback((activityId: string) => {
    setLocalActivities((prev) => prev.filter((a) => a.id !== activityId));
  }, []);

  return {
    localActivities,
    isRefreshing,
    isLoadingMore,
    visibleCount,
    search,
    debouncedSearch,
    onSearchChange,
    clearSearch,
    refreshActivities,
    loadMore,
    resetPagination,
    markLocalAsRead,
    markAllLocalAsRead,
    hideLocalActivity,
  };
}