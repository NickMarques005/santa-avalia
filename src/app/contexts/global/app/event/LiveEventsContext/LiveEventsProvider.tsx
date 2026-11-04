import React, { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LiveEventsContext } from "./LiveEventsContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSocket } from "../../realtime/SocketContext";
import {
  MY_LIVE_EVENTS_QUERY_KEY,
  useGetMyLiveEvents,
} from "@/features/events/services/useGetMyLiveEvents.api";

export const LiveEventsProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const { socket } = useSocket();
  const { user } = useUser();
  const { liveEvents, isLoading } = useGetMyLiveEvents({ enabled: !!user?.uid });

  useEffect(() => {
    if (!socket || !user?.id) return;

    // Sem userId: o servidor deriva a sala da sessão autenticada do socket. Refaz a inscrição a cada
    // (re)conexão — as salas do socket.io se perdem quando a conexão cai.
    const subscribe = () => socket.emit("subscribeLiveEvents");
    // Evento passou a ser/deixou de ser "ao vivo" (início, fim, cancelamento…): o aviso não carrega
    // dados, só manda refazer o fetch (a fonte de verdade segue sendo o REST).
    const handleChanged = () => {
      void queryClient.invalidateQueries({ queryKey: [...MY_LIVE_EVENTS_QUERY_KEY] });
    };

    if (socket.connected) subscribe();
    socket.on("connect", subscribe);
    socket.on("live-events:changed", handleChanged);

    return () => {
      socket.off("connect", subscribe);
      socket.off("live-events:changed", handleChanged);
    };
  }, [socket, user?.id, queryClient]);

  const notificationCount = useMemo(
    () => liveEvents.filter((event) => event.status === "in_progress").length,
    [liveEvents],
  );

  const value = useMemo(
    () => ({ liveEvents, isLoading, notificationCount }),
    [liveEvents, isLoading, notificationCount],
  );

  return (
    <LiveEventsContext.Provider value={value}>
      {children}
    </LiveEventsContext.Provider>
  );
};
