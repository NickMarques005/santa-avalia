import { useCallback, useEffect, useState, type RefObject } from "react";
import { useFallbackAnchorRef } from "@/shared/hooks/ui/popover/useFallbackAnchorRef";
import { useNotificationsService } from "@/features/notifications/hooks/useNotificationsService";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";
import UserNotificationsPopover from "../../components/UserNotificationsPopover";
import type { Placement } from "@floating-ui/react";
import type { CSSProperties } from "react";
import {
  NotificationCategoryFilter,
  NotificationReadFilter,
} from "@/features/notifications/types/notification.types";

interface NotificationControllerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  /** Âncora quando o sino não está na tela (header mobile esconde) — em geral o avatar. */
  fallbackTriggerRef?: RefObject<HTMLElement | null>;
  placement?: Placement;
  style?: CSSProperties;
}

const NotificationController = ({
  isOpen,
  onClose,
  triggerRef,
  fallbackTriggerRef,
  placement,
  style,
}: NotificationControllerProps) => {
  const anchorRef = useFallbackAnchorRef(triggerRef, fallbackTriggerRef);

  const { unreadCount } = useNotifications();

  // Dois eixos de filtro independentes — estado vive aqui, não no componente de UI
  const [categoryFilter, setCategoryFilter] =
    useState<NotificationCategoryFilter>("all");
  const [readFilter, setReadFilter] = useState<NotificationReadFilter>("all");

  const {
    notifications,
    isLoading,
    isLoadingMore,
    hasNextPage,
    isMarkingAsRead,
    isMarkingAllAsRead,
    markAsRead,
    markAllAsRead,
    markBatchAsRead,
    onLoadMore,
    refetch,
  } = useNotificationsService({
    enabled: isOpen,
    categoryFilter,
    readFilter,
  });

  const [isRefetching, setIsRefetching] = useState(false);

  const handleRefetch = useCallback(() => {
    setIsRefetching(true);
    refetch().finally(() => setIsRefetching(false));
  }, [refetch]);

  // Revalida ao reabrir — cache aparece instantâneo, atualização em background
  useEffect(() => {
    if (isOpen) refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Reseta filtros ao fechar — próxima abertura começa no estado padrão
  useEffect(() => {
    if (!isOpen) {
      setCategoryFilter("all");
      setReadFilter("all");
    }
  }, [isOpen]);

  return (
    <UserNotificationsPopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={anchorRef}
      placement={placement}
      style={style}
      notifications={notifications}
      isLoading={isLoading}
      isFetching={isRefetching}
      isLoadingMore={isLoadingMore}
      hasNextPage={hasNextPage}
      isMarkingAsRead={isMarkingAsRead}
      isMarkingAllAsRead={isMarkingAllAsRead}
      onMarkAsRead={markAsRead}
      onMarkAllAsRead={markAllAsRead}
      onMarkBatchAsRead={markBatchAsRead}
      onLoadMore={onLoadMore}
      onRefetch={handleRefetch}
      unreadCount={unreadCount}
      categoryFilter={categoryFilter}
      readFilter={readFilter}
      onCategoryFilterChange={setCategoryFilter}
      onReadFilterChange={setReadFilter}
    />
  );
};

export default NotificationController;
