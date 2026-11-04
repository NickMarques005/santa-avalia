import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { EventRoomContext } from "./EventRoomContext";
import type { EventRoomProviderProps } from "./types";
import { useSocket } from "../SocketContext";

// Ao sair da última tela que usa a room, o `unsubscribeEvent` espera um pouco: na troca de tela (live ↔ avaliação)
// o `leave` da antiga roda antes do `join` da nova, e sem a espera a presença do usuário no evento piscaria (saída + entrada).
const LEAVE_GRACE_MS = 1500;

/**
 * Dono da inscrição nas rooms `event:{id}` do socket: conta quantas telas usam cada room, entra uma vez só e
 * reinscreve tudo ao reconectar (as rooms do socket.io se perdem na queda). A presença do usuário no evento é a
 * própria inscrição — o servidor a deriva da room (`subscribeEvent`/`unsubscribeEvent`).
 */
export const EventRoomProvider: React.FC<EventRoomProviderProps> = ({ children }) => {
  const { socket } = useSocket();
  const socketRef = useRef(socket);
  const countsRef = useRef(new Map<string, number>());
  const leaveTimersRef = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  useEffect(() => {
    socketRef.current = socket;
    if (!socket) return;

    const resubscribe = () => countsRef.current.forEach((_, eventId) => socket.emit("subscribeEvent", eventId));
    if (socket.connected) resubscribe();
    socket.on("connect", resubscribe);
    return () => {
      socket.off("connect", resubscribe);
    };
  }, [socket]);

  useEffect(() => {
    const timers = leaveTimersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const joinEventRoom = useCallback((eventId: string) => {
    const counts = countsRef.current;
    const timers = leaveTimersRef.current;

    // Saída pendente = a inscrição ainda vale no servidor; só cancela a saída.
    const pendingLeave = timers.get(eventId);
    if (pendingLeave) {
      clearTimeout(pendingLeave);
      timers.delete(eventId);
    }

    const next = (counts.get(eventId) ?? 0) + 1;
    counts.set(eventId, next);
    if (next === 1 && !pendingLeave) socketRef.current?.emit("subscribeEvent", eventId);

    let left = false;
    return () => {
      if (left) return;
      left = true;

      const remaining = (counts.get(eventId) ?? 1) - 1;
      if (remaining > 0) {
        counts.set(eventId, remaining);
        return;
      }
      counts.delete(eventId);
      timers.set(
        eventId,
        setTimeout(() => {
          timers.delete(eventId);
          socketRef.current?.emit("unsubscribeEvent", eventId);
        }, LEAVE_GRACE_MS),
      );
    };
  }, []);

  const value = useMemo(() => ({ joinEventRoom }), [joinEventRoom]);

  return <EventRoomContext.Provider value={value}>{children}</EventRoomContext.Provider>;
};

EventRoomProvider.displayName = "EventRoomProvider";
