import { useCallback, useEffect, useState, type CSSProperties, type RefObject } from "react";
import type { Placement } from "@floating-ui/react";
import { useNotificationsService } from "@/features/notifications/hooks/useNotificationsService";
import { useGetNotificationUnreadCount } from "@/features/notifications/services/useGetNotificationUnreadCount.api";
import UserNotificationsPopover from "../../components/UserNotificationsPopover";
import type { NotificationReadFilter } from "@/features/notifications/types/notification.types";

interface EventNotificationsControllerProps {
  eventId: string;
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: RefObject<HTMLElement | null>;
  placement?: Placement;
  style?: CSSProperties;
}

const noop = () => undefined;

// Painel "Notificações do Evento" do live: os avisos daquele evento (andamento das avaliações e sessões, prazo estendido,
// evento iniciado…), com lista e contador próprios. Mesmo popover da plataforma, sem as categorias.
const EventNotificationsController = ({ eventId, isOpen, onClose, triggerRef, placement, style }: EventNotificationsControllerProps) => {
  const { data: unreadData } = useGetNotificationUnreadCount({ eventId });
  const unreadCount = unreadData?.data?.unread ?? 0;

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
  } = useNotificationsService({ enabled: isOpen, readFilter, eventId });

  const [isRefetching, setIsRefetching] = useState(false);
  const handleRefetch = useCallback(() => {
    setIsRefetching(true);
    refetch().finally(() => setIsRefetching(false));
  }, [refetch]);

  // Revalida ao reabrir (o cache aparece na hora, a atualização vem em segundo plano) e volta ao filtro padrão ao fechar.
  useEffect(() => {
    if (isOpen) refetch();
    else setReadFilter("all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <UserNotificationsPopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement={placement}
      style={style}
      title="Notificações do Evento"
      showCategoryFilter={false}
      showCloseButton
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
      categoryFilter="all"
      readFilter={readFilter}
      onCategoryFilterChange={noop}
      onReadFilterChange={setReadFilter}
    />
  );
};

export default EventNotificationsController;
