import { useInfiniteQuery } from "@tanstack/react-query";
import {
  fetchNotificationsPage,
  NotificationPaginatedResult,
} from "./helpers/fetchNotificationsPage.helper.api";
import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";

const DEFAULT_LIMIT = 20;

interface UseGetNotificationsParams {
  limit?: number;
  enabled?: boolean;
  categoryFilter?: NotificationCategoryFilter;
  readFilter?: NotificationReadFilter;
  eventId?: string;
}

export const NOTIFICATIONS_QUERY_KEY = ["notifications", "list"] as const;

export const useGetNotifications = ({
  limit = DEFAULT_LIMIT,
  enabled = true,
  categoryFilter = "all",
  readFilter = "all",
  eventId,
}: UseGetNotificationsParams = {}) => {
  return useInfiniteQuery<NotificationPaginatedResult, Error>({
    // Filtros fazem parte da cache key — mudar filtro = nova query separada
    queryKey: [
      ...NOTIFICATIONS_QUERY_KEY,
      { limit, categoryFilter, readFilter, eventId },
    ],
    queryFn: async ({ pageParam }) => {
      const page = typeof pageParam === "number" ? pageParam : 1;
      return fetchNotificationsPage({
        pageParam: page,
        limit,
        categoryFilter,
        readFilter,
        eventId,
      });
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    enabled,
    staleTime: 1000 * 60 * 2,
    retry: 2,
  });
};
