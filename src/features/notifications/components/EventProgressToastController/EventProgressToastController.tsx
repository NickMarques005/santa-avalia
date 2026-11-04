import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useAppReady } from "@/shared/hooks/app/useAppReady";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { getEventLivePath } from "@/shared/constants/paths/app/event/eventPaths";
import {
  claimEventProgressToast,
  showEventProgressToast,
  toEventProgressNotification,
} from "@/features/events/helpers/eventProgressToast.helper";
import EventStartedPopup from "@/features/ui/popup/components/EventStartedPopup";
import { useEventProgressCatchUp } from "../../hooks/useEventProgressCatchUp";
import { useMarkEventProgressSeen } from "../../services/useMarkEventProgressSeen.api";
import type { EventProgressNotification } from "../../services/useGetUnseenEventProgress.api";
import type { NotificationData } from "../../types/notification.types";

/**
 * Avisos de progresso do evento fora da tela de edição: toasts de marco/fase concluídos (o que o usuário perdeu
 * enquanto estava fora — catch-up — e o aviso ao vivo, `notification:new`) e o popup "O evento começou". Vive dentro
 * do router (RootLayout) para os toasts/popup poderem navegar; o NotificationsProvider fica só com os dados
 * (contador/lista).
 */
const EventProgressToasts: React.FC = () => {
  const { socket } = useSocket();
  const { user } = useUser();
  const { pathname } = useLocation();
  const { navigateToEventEditRoot, navigateToEventLiveRoot } = useEventNavigation();
  const { mutate: markSeen } = useMarkEventProgressSeen();
  // Fila: vários eventos podem começar juntos; o popup mostra um de cada vez.
  const [startedQueue, setStartedQueue] = useState<EventProgressNotification[]>([]);

  // Callbacks estáveis: os efeitos abaixo não podem reassinar/refazer a cada render por causa do navigate.
  const navigateRef = useRef(navigateToEventEditRoot);
  const navigateLiveRef = useRef(navigateToEventLiveRoot);
  const pathnameRef = useRef(pathname);
  useEffect(() => {
    navigateRef.current = navigateToEventEditRoot;
    navigateLiveRef.current = navigateToEventLiveRoot;
    pathnameRef.current = pathname;
  });
  const onViewEvent = useCallback((eventId: string) => navigateRef.current(eventId), []);

  const markStartedSeen = useCallback(
    (item: EventProgressNotification) => markSeen({ eventId: item.eventId, progressKeys: [item.progressKey] }),
    [markSeen],
  );

  const onEventStarted = useCallback(
    (item: EventProgressNotification) => {
      // Quem já está no andamento desse evento vê a página mudar sozinha — sem popup, só marca como visto.
      if (pathnameRef.current.startsWith(getEventLivePath(item.eventId))) {
        markStartedSeen(item);
        return;
      }
      setStartedQueue((queue) => [...queue, item]);
    },
    [markStartedSeen],
  );

  useEventProgressCatchUp(user?.id, onViewEvent, onEventStarted);

  useEffect(() => {
    if (!socket) return;

    const handleNewNotification = (notification: NotificationData) => {
      const progress = toEventProgressNotification(notification);
      // Aba oculta: segue não lido e o catch-up mostra ao voltar.
      if (!progress || document.visibilityState !== "visible") return;

      if (progress.kind === "event_started") {
        if (claimEventProgressToast(progress.eventId, progress.progressKey)) onEventStarted(progress);
        return;
      }

      if (claimEventProgressToast(progress.eventId, progress.progressKey)) {
        showEventProgressToast(progress, () => onViewEvent(progress.eventId));
      }
      markSeen({ eventId: progress.eventId, progressKeys: [progress.progressKey] });
    };

    socket.on("notification:new", handleNewNotification);
    return () => {
      socket.off("notification:new", handleNewNotification);
    };
  }, [socket, markSeen, onViewEvent, onEventStarted]);

  const current = startedQueue[0] ?? null;

  const dismiss = useCallback(() => {
    if (!current) return;
    markStartedSeen(current);
    setStartedQueue((queue) => queue.slice(1));
  }, [current, markStartedSeen]);

  const participate = useCallback(() => {
    if (!current) return;
    dismiss();
    navigateLiveRef.current(current.eventId);
  }, [current, dismiss]);

  return (
    <EventStartedPopup
      isOpen={current !== null}
      eventName={current?.eventName ?? ""}
      imageUrl={current?.imageUrl}
      locationName={current?.locationName}
      onDismiss={dismiss}
      onParticipate={participate}
    />
  );
};

// Nada de toast/popup antes do app estar pronto (mesmo gate do AppPopupControllerGroup).
const EventProgressToastController: React.FC = () => {
  const appReady = useAppReady();
  return appReady ? <EventProgressToasts /> : null;
};

export default EventProgressToastController;
