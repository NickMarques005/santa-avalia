import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { NotificationsContext } from "./NotificationsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import {
  useGetNotificationUnreadCount,
  NOTIFICATION_UNREAD_COUNT_QUERY_KEY,
} from "@/resources/api/services/notification/useGetNotificationUnreadCount.api";
import { useSocket } from "../../realtime/SocketContext";
import { NotificationData } from "@/shared/types/features/notification/notification.types";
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

    socket.emit("subscribeNotifications", user.id);

    const handleNewNotification = (_notification: NotificationData) => {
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
