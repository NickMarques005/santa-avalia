import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { NotificationsContext } from "./NotificationsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import {
  useGetNotificationUnreadCount,
  NOTIFICATION_UNREAD_COUNT_QUERY_KEY,
} from "@/features/notifications/services/useGetNotificationUnreadCount.api";
import { NOTIFICATIONS_QUERY_KEY } from "@/features/notifications/services/useGetNotifications.api";
import { notificationToastService } from "@/resources/toast/notificationToastService";
import { useSocket } from "../../realtime/SocketContext";
import { NotificationData } from "@/features/notifications/types/notification.types";
import type { Response } from "@/shared/types/api/response.types";

interface NotificationsProviderProps {
  children: React.ReactNode;
}

export const NotificationsProvider = ({
  children,
}: NotificationsProviderProps) => {
  const queryClient = useQueryClient();
  const { socket } = useSocket();
  const { user } = useUser();

  // Busca o unreadCount ao logar — fonte de verdade única, sem depender do popover
  const { data } = useGetNotificationUnreadCount({ enabled: !!user?.uid });

  useEffect(() => {
    if (!socket || !user?.id) return;

    // Sem userId: o servidor deriva a sala da sessão autenticada do socket.
    socket.emit("subscribeNotifications");

    const handleNewNotification = (notification: NotificationData) => {
      // Nova notificação chega não lida — incrementa o count no cache sem refetch
      queryClient.setQueryData<Response<{ unread: number }>>(
        [...NOTIFICATION_UNREAD_COUNT_QUERY_KEY],
        (old) => {
          if (!old?.data) return old;
          return {
            ...old,
            data: { unread: (old.data.unread ?? 0) + 1 },
          };
        },
      );

      // Lista: refetch no próximo uso (popover aberto atualiza na hora).
      void queryClient.invalidateQueries({ queryKey: [...NOTIFICATIONS_QUERY_KEY] });

      // Toast só com a aba visível — com a aba oculta, quem avisa é o push do SO (se ativo).
      if (document.visibilityState === "visible") {
        notificationToastService.notify(notification.title);
      }
    };

    socket.on("notification:new", handleNewNotification);

    return () => {
      socket.off("notification:new", handleNewNotification);
    };
  }, [socket, user?.id, queryClient]);

  const unreadCount = data?.data?.unread ?? 0;

  return (
    <NotificationsContext.Provider value={{ unreadCount }}>
      {children}
    </NotificationsContext.Provider>
  );
};
