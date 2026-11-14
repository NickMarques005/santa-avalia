import {
  NotificationData,
  NotificationType,
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";

export interface BaseNotificationsContentProps {
  onClose?: () => void;
  // Painel de um evento (live): título próprio e sem as categorias (todos os avisos são do evento).
  title?: string;
  showCategoryFilter?: boolean;
  // Botão de fechar fora do mobile (painel aberto por um menu, sem um gatilho que alterne).
  showCloseButton?: boolean;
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
