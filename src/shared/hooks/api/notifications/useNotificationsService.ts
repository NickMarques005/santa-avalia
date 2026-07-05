import { useQueryClient, InfiniteData } from "@tanstack/react-query";
import {
  NOTIFICATIONS_QUERY_KEY,
  useGetNotifications,
} from "@/resources/api/services/notification/useGetNotifications.api";
import { NotificationPaginatedResult } from "@/resources/api/services/notification/helpers/fetchNotificationsPage.helper.api";
import { NOTIFICATION_UNREAD_COUNT_QUERY_KEY } from "@/resources/api/services/notification/useGetNotificationUnreadCount.api";
import { useMarkNotificationRead } from "@/resources/api/services/notification/useMarkNotificationRead.api";
import { useMarkAllNotificationsRead } from "@/resources/api/services/notification/useMarkAllNotificationsRead.api";
import { useMarkBatchNotificationsRead } from "@/resources/api/services/notification/useMarkBatchNotificationsRead.api";
import {
  NotificationData,
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/shared/types/features/notification/notification.types";

type NotificationsInfiniteData = InfiniteData<NotificationPaginatedResult>;

interface UseNotificationsServiceParams {
  limit?: number;
  enabled?: boolean;
  categoryFilter?: NotificationCategoryFilter;
  readFilter?: NotificationReadFilter;
}

export function useNotificationsService(
  params: UseNotificationsServiceParams = {},
) {
  const { limit = 20, categoryFilter = "all", readFilter = "all" } = params;
  const queryClient = useQueryClient();

  const notificationsQuery = useGetNotifications({
    ...params,
    categoryFilter,
    readFilter,
  });

  const { mutate: markReadMutate, isPending: isMarkingAsRead } =
    useMarkNotificationRead();
  const { mutate: markAllReadMutate, isPending: isMarkingAllAsRead } =
    useMarkAllNotificationsRead();
  const { mutate: markBatchReadMutate, isPending: isMarkingBatchAsRead } =
    useMarkBatchNotificationsRead();

  const notifications =
    notificationsQuery.data?.pages.flatMap((p) => p.data) ?? [];

  const activeCacheKey = [
    ...NOTIFICATIONS_QUERY_KEY,
    { limit, categoryFilter, readFilter },
  ];

  // Invalida tanto a lista quanto o unread count em caso de erro
  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_QUERY_KEY });
    queryClient.invalidateQueries({
      queryKey: [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
    });
  };

  // Atualiza read:true nos itens da lista — otimista
  const applyOptimisticRead = (
    itemUpdater: (n: NotificationData) => NotificationData,
  ) => {
    queryClient.setQueryData<NotificationsInfiniteData>(
      activeCacheKey,
      (old) => {
        if (!old) return old;
        const pages = old.pages.map((page) => ({
          ...page,
          data: page.data.map((n) => itemUpdater(n)),
        }));
        return { ...old, pages };
      },
    );
  };

  // Decrementa o unread count na query dedicada — otimista
  const decrementUnreadCount = (by: number) => {
    if (by <= 0) return;
    queryClient.setQueryData<{ data?: { unread: number } }>(
      [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
      (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: { unread: Math.max(0, (old.data.unread ?? 0) - by) },
        };
      },
    );
  };

  const markAsRead = (id: string) => {
    const target = notifications.find((n) => n.id === id);
    if (target && !target.read) decrementUnreadCount(1);

    applyOptimisticRead((n) =>
      n.id === id && !n.read
        ? { ...n, read: true, readAt: new Date().toISOString() }
        : n,
    );
    markReadMutate(id, { onError: invalidateAll });
  };

  const markBatchAsRead = (ids: string[]) => {
    if (ids.length === 0) return;
    const idSet = new Set(ids);
    const unreadCount = notifications.filter(
      (n) => idSet.has(n.id) && !n.read,
    ).length;
    decrementUnreadCount(unreadCount);

    applyOptimisticRead((n) =>
      idSet.has(n.id) && !n.read
        ? { ...n, read: true, readAt: new Date().toISOString() }
        : n,
    );
    markBatchReadMutate({ ids }, { onError: invalidateAll });
  };

  const markAllAsRead = () => {
    // markAll zera tudo — invalida o count para buscar o valor real do servidor
    applyOptimisticRead((n) =>
      !n.read ? { ...n, read: true, readAt: new Date().toISOString() } : n,
    );
    markAllReadMutate(undefined, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
        });
      },
      onError: invalidateAll,
    });
  };

  const onLoadMore = () => {
    if (
      notificationsQuery.hasNextPage &&
      !notificationsQuery.isFetchingNextPage
    ) {
      notificationsQuery.fetchNextPage();
    }
  };

  return {
    notifications,
    hasNextPage: notificationsQuery.hasNextPage,
    isLoading: notificationsQuery.isLoading,
    isLoadingMore: notificationsQuery.isFetchingNextPage,
    isFetching: notificationsQuery.isFetching,
    isMarkingAsRead,
    isMarkingAllAsRead,
    isMarkingBatchAsRead,
    markAsRead,
    markBatchAsRead,
    markAllAsRead,
    onLoadMore,
    refetch: notificationsQuery.refetch,
  };
}
