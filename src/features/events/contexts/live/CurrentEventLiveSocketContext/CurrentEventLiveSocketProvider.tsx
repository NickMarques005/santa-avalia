import React, { useEffect, useMemo, useState } from "react";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import type { EventSocketUpdatePayload } from "@/features/events/types/event.update.types";
import type { EventPresenceUpdatePayload } from "@/features/events/types/event.presence.types";
import { CurrentEventLiveSocketContext } from "./CurrentEventLiveSocketContext";
import type { CurrentEventLiveSocketProviderProps } from "./types";

// Scaffold do socket do modo live — assina a room event:{id} igual ao
// EditEventSocketProvider, mas sem merge de cache real ainda: o backend não
// emite os subtipos novos de "lifecycle"/"resource" listados no RDN Evento
// em Andamento §6 (event-started/event-completed/extended/... e
// evaluation_status_changed) por enquanto. Cada branch é um console.log
// documentando o que vai entrar aqui quando o emissor existir.
export const CurrentEventLiveSocketProvider: React.FC<CurrentEventLiveSocketProviderProps> = ({ children }) => {
  const { socket } = useSocket();
  const { event } = useCurrentEventLive();
  const eventId = event?.id;
  const [onlineCount, setOnlineCount] = useState(0);

  /*
  useEffect(() => {
    if (!socket || !eventId) return;

    const subscribe = () => socket.emit("subscribeEvent", eventId);
    subscribe();
    socket.on("connect", subscribe);

    const handlePresence = (payload: EventPresenceUpdatePayload) => {
      if (payload.eventId !== eventId) return;
      setOnlineCount(payload.onlineCount);
      console.log("[live-socket] presence:update", payload);
    };
    socket.on("presence:update", handlePresence);

    const handleUpdate = (payload: EventSocketUpdatePayload) => {
      if (payload.eventId !== eventId) return;

      switch (payload.kind) {
        case "lifecycle":
          console.log("[live-socket] lifecycle", payload.subType, payload);
          break;
        case "resource":
          if (payload.resourceType === "evaluation") {
            console.log("[live-socket] evaluation resource update", payload.subType, payload);
          } else {
            console.log("[live-socket] resource update", payload.resourceType, payload.subType, payload);
          }
          break;
        case "settings":
          console.log("[live-socket] settings update", payload);
          break;
        default:
          console.log("[live-socket] unhandled kind", payload.kind, payload);
          break;
      }
    };
    socket.on("event:update", handleUpdate);

    return () => {
      socket.off("connect", subscribe);
      socket.off("event:update", handleUpdate);
      socket.off("presence:update", handlePresence);
      socket.emit("unsubscribeEvent", eventId);
    };
  }, [socket, eventId]);
  */

  const value = useMemo(() => ({ onlineCount }), [onlineCount]);

  return (
    <CurrentEventLiveSocketContext.Provider value={value}>
      {children}
    </CurrentEventLiveSocketContext.Provider>
  );
};

CurrentEventLiveSocketProvider.displayName = "CurrentEventLiveSocketProvider";
