import {
  NotificationData,
  NotificationType,
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/shared/types/features/notification/notification.types";

export interface BaseNotificationsContentProps {
  onClose?: () => void;
  // Dados
  notifications: NotificationData<NotificationType>[];
  isLoading: boolean;
  isFetching: boolean;
  isLoadingMore: boolean;
  hasNextPage: boolean;
  isMarkingAsRead: boolean;
  isMarkingAllAsRead: boolean;
  unreadCount: number;
  // Ações
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onMarkBatchAsRead: (ids: string[]) => void;
  onLoadMore: () => void;
  onRefetch: () => void;
  // Filtros
  categoryFilter: NotificationCategoryFilter;
  readFilter: NotificationReadFilter;
  onCategoryFilterChange: (value: NotificationCategoryFilter) => void;
  onReadFilterChange: (value: NotificationReadFilter) => void;
}
