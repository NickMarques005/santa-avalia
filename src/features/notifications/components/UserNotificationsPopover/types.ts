import {
  NotificationData,
  NotificationType,
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";
import type { Placement } from "@floating-ui/react";
import type { CSSProperties, RefObject } from "react";

export interface UserNotificationsPopoverProps {
  isOpen: boolean;
  onClose?: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  style?: CSSProperties;
  placement?: Placement;
  // Painel de um evento (live)
  title?: string;
  showCategoryFilter?: boolean;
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
  // Ações de leitura
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onMarkBatchAsRead: (ids: string[]) => void;
  onLoadMore: () => void;
  onRefetch: () => void;
  // Filtros — controlados pelo NotificationController
  categoryFilter: NotificationCategoryFilter;
  readFilter: NotificationReadFilter;
  onCategoryFilterChange: (value: NotificationCategoryFilter) => void;
  onReadFilterChange: (value: NotificationReadFilter) => void;
}
