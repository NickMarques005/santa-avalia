import { useQueryClient, InfiniteData } from "@tanstack/react-query";
import {
  NOTIFICATIONS_QUERY_KEY,
  useGetNotifications,
} from "@/features/notifications/services/useGetNotifications.api";
import { NotificationPaginatedResult } from "@/features/notifications/services/helpers/fetchNotificationsPage.helper.api";
import {
  NOTIFICATION_UNREAD_COUNT_QUERY_KEY,
  eventNotificationUnreadKey,
} from "@/features/notifications/services/useGetNotificationUnreadCount.api";
import { useMarkNotificationRead } from "@/features/notifications/services/useMarkNotificationRead.api";
import { useMarkAllNotificationsRead } from "@/features/notifications/services/useMarkAllNotificationsRead.api";
import { useMarkBatchNotificationsRead } from "@/features/notifications/services/useMarkBatchNotificationsRead.api";
import {
  NotificationData,
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";

type NotificationsInfiniteData = InfiniteData<NotificationPaginatedResult>;

interface UseNotificationsServiceParams {
  limit?: number;
  enabled?: boolean;
  categoryFilter?: NotificationCategoryFilter;
  readFilter?: NotificationReadFilter;
  // Painel de um evento (live): lista e contador próprios; marcar como lido ainda reflete no contador global.
  eventId?: string;
}

export function useNotificationsService(
  params: UseNotificationsServiceParams = {},
) {
  const { limit = 20, categoryFilter = "all", readFilter = "all", eventId } = params;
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
    { limit, categoryFilter, readFilter, eventId },
  ];
  const unreadKey = eventId
    ? [...eventNotificationUnreadKey(eventId)]
    : [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY];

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
  const decrementUnreadCount = (by: number, key: readonly unknown[] = unreadKey) => {
    if (by <= 0) return;
    queryClient.setQueryData<{ data?: { unread: number } }>(
      [...key],
      (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: { unread: Math.max(0, (old.data.unread ?? 0) - by) },
        };
      },
    );
  };

  // No painel do evento, os avisos que também existem na lista global (não `liveOnly`) baixam o contador global junto.
  const decrementGlobalToo = (count: number) => {
    if (eventId) decrementUnreadCount(count, NOTIFICATION_UNREAD_COUNT_QUERY_KEY);
  };

  // Fora do painel do evento, o contador de cada evento pode ter ficado defasado: relê.
  const syncEventCounts = () => {
    if (eventId) return;
    queryClient.invalidateQueries({
      queryKey: [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
      predicate: (query) => query.queryKey.length > NOTIFICATION_UNREAD_COUNT_QUERY_KEY.length,
    });
  };

  const markAsRead = (id: string) => {
    const target = notifications.find((n) => n.id === id);
    if (target && !target.read) {
      decrementUnreadCount(1);
      if (!target.liveOnly) decrementGlobalToo(1);
    }

    applyOptimisticRead((n) =>
      n.id === id && !n.read
        ? { ...n, read: true, readAt: new Date().toISOString() }
        : n,
    );
    markReadMutate(id, { onError: invalidateAll, onSuccess: syncEventCounts });
  };

  const markBatchAsRead = (ids: string[]) => {
    if (ids.length === 0) return;
    const idSet = new Set(ids);
    const unreadTargets = notifications.filter((n) => idSet.has(n.id) && !n.read);
    decrementUnreadCount(unreadTargets.length);
    decrementGlobalToo(unreadTargets.filter((n) => !n.liveOnly).length);

    applyOptimisticRead((n) =>
      idSet.has(n.id) && !n.read
        ? { ...n, read: true, readAt: new Date().toISOString() }
        : n,
    );
    markBatchReadMutate({ ids }, { onError: invalidateAll, onSuccess: syncEventCounts });
  };

  const markAllAsRead = () => {
    // markAll zera tudo — invalida o count para buscar o valor real do servidor
    applyOptimisticRead((n) =>
      !n.read ? { ...n, read: true, readAt: new Date().toISOString() } : n,
    );
    markAllReadMutate(eventId ? { eventId } : undefined, {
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
