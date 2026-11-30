import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useSocket } from "@/app/contexts/global/app/realtime/SocketContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useAppReady } from "@/shared/hooks/app/useAppReady";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { UserRole } from "@/shared/types/auth/userRole.types";
import { resolveNotificationRoute } from "../../helpers/resolveNotificationRoute";
import {
  isEventCancelledNotification,
  isPopupNotification,
  useGetUnseenPopupNotifications,
  useMarkPopupNotificationSeen,
} from "../../services/usePopupNotifications.api";
import type {
  AccountNotificationData,
  EventNotificationData,
  NotificationData,
  PresentationNotificationData,
} from "../../types/notification.types";

// Popups só baixam quando uma notificação chega na fila (lottie e afins fora do boot).
const PresentationStartedPopup = lazy(() => import("@/features/ui/popup/components/PresentationStartedPopup"));
const PresentationFinishedPopup = lazy(() => import("@/features/ui/popup/components/PresentationFinishedPopup"));
const ResultsPublishedPopup = lazy(() => import("@/features/ui/popup/components/ResultsPublishedPopup"));
const RoleChangedPopup = lazy(() => import("@/features/ui/popup/components/RoleChangedPopup"));
const EventClosedPopup = lazy(() => import("@/features/ui/popup/components/EventClosedPopup"));

// Já enfileirados nesta sessão: o catch-up (refetch ao focar) e o socket não repetem o mesmo popup.
const claimed = new Set<string>();
const claim = (id: string) => {
  if (claimed.has(id)) return false;
  claimed.add(id);
  return true;
};

const numberOf = (value: unknown) => (typeof value === "number" ? value : null);

/**
 * Popups vindos das notificações: apresentação começou/encerrou, evento encerrado, resultados do evento publicados e
 * cargo alterado.
 * Mesma regra do "O evento começou": mostrado uma vez (ao vivo pelo socket ou no catch-up ao entrar/voltar para a
 * aba), um de cada vez, e marcado como lido ao dispensar.
 */
const NotificationPopups: React.FC = () => {
  const { socket } = useSocket();
  const { user, updateUserFields } = useUser();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data } = useGetUnseenPopupNotifications(user?.id);
  const { mutate: markSeen } = useMarkPopupNotificationSeen();
  const [queue, setQueue] = useState<NotificationData[]>([]);

  const pathnameRef = useRef(pathname);
  const userRoleRef = useRef(user?.role);
  const updateUserFieldsRef = useRef(updateUserFields);
  useEffect(() => {
    pathnameRef.current = pathname;
    userRoleRef.current = user?.role;
    updateUserFieldsRef.current = updateUserFields;
  });

  const enqueue = useCallback(
    (notification: NotificationData) => {
      if (!isPopupNotification(notification) || !claim(notification.id)) return;
      // Cargo trocado com a sessão aberta: o usuário só é carregado ao abrir o app, então aplica o cargo novo (que
      // vem no próprio aviso) no contexto — senão guards, menus e os atalhos do popup seguem o cargo antigo. Sem
      // refetch: nada de loading, e uma falha de rede não derruba a sessão (o refreshUser limpa o usuário no erro).
      if (notification.trigger === "account_role_changed") {
        const { newRole } = notification.properties.content as AccountNotificationData;
        if (newRole && newRole !== userRoleRef.current) {
          updateUserFieldsRef.current({ role: newRole as UserRole });
          // O que já está carregado veio com o cargo antigo (ex.: `permissions` do evento, listas da Home): refaz,
          // para as telas abertas sem guard de rota esconderem/mostrarem ações sem precisar recarregar a página.
          void queryClient.invalidateQueries();
        }
      }
      // Quem já está na página da apresentação vê o início acontecer: sem popup, só marca como visto.
      if (notification.trigger === "presentation_started") {
        const { presentationId } = notification.properties.content as PresentationNotificationData;
        if (pathnameRef.current.startsWith(`${CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS}/${presentationId}`)) {
          markSeen({ ids: [notification.id] });
          return;
        }
      }
      setQueue((items) => [...items, notification]);
    },
    [markSeen, queryClient],
  );

  useEffect(() => {
    data?.data?.forEach(enqueue);
  }, [data, enqueue]);

  useEffect(() => {
    if (!socket) return;
    const handleNewNotification = (notification: NotificationData) => {
      // Aba oculta: segue não lido e o catch-up mostra ao voltar.
      if (document.visibilityState === "visible") enqueue(notification);
    };
    socket.on("notification:new", handleNewNotification);
    return () => {
      socket.off("notification:new", handleNewNotification);
    };
  }, [socket, enqueue]);

  const current = queue[0] ?? null;

  const dismiss = useCallback(() => {
    if (!current) return;
    markSeen({ ids: [current.id] });
    setQueue((items) => items.slice(1));
  }, [current, markSeen]);

  const goTo = useCallback(
    (path: string, state?: unknown) => {
      dismiss();
      navigate(path, { state });
    },
    [dismiss, navigate],
  );

  const openNotification = useCallback(() => {
    if (!current) return;
    const route = resolveNotificationRoute(current);
    if (route?.type === "internal") goTo(route.path, route.state);
    else dismiss();
  }, [current, goTo, dismiss]);

  if (!current) return null;
  const metadata = current.properties.content.metadata ?? {};

  switch (current.trigger) {
    case "presentation_started": {
      const content = current.properties.content as PresentationNotificationData;
      return (
        <PresentationStartedPopup
          key={current.id}
          isOpen
          presentationName={content.presentationName}
          imageUrl={(metadata.imageUrl as string | null | undefined) ?? null}
          onDismiss={dismiss}
          onParticipate={openNotification}
        />
      );
    }
    case "presentation_finished": {
      const content = current.properties.content as PresentationNotificationData;
      return (
        <PresentationFinishedPopup
          key={current.id}
          isOpen
          presentationName={content.presentationName}
          imageUrl={(metadata.imageUrl as string | null | undefined) ?? null}
          projectCount={numberOf(metadata.projectCount)}
          evaluationCount={numberOf(metadata.evaluationCount)}
          onDismiss={dismiss}
          onViewResults={openNotification}
        />
      );
    }
    case "results_published": {
      const content = current.properties.content as EventNotificationData;
      return (
        <ResultsPublishedPopup
          key={current.id}
          isOpen
          eventName={content.eventName}
          projectCount={numberOf(metadata.projectCount)}
          evaluationCount={numberOf(metadata.evaluationCount)}
          evaluatorCount={numberOf(metadata.evaluatorCount)}
          onDismiss={dismiss}
          onViewResults={openNotification}
        />
      );
    }
    case "event_completed":
    case "event_schedule_changed": {
      const content = current.properties.content as EventNotificationData;
      const cancelled = isEventCancelledNotification(current);
      return (
        <EventClosedPopup
          key={current.id}
          isOpen
          eventName={content.eventName}
          imageUrl={(metadata.imageUrl as string | null | undefined) ?? null}
          closedEarly={current.trigger === "event_schedule_changed"}
          cancelled={cancelled}
          cancelReason={cancelled ? ((metadata.reason as string | null | undefined) ?? null) : null}
          projectCount={numberOf(metadata.projectCount)}
          evaluationCount={numberOf(metadata.evaluationCount)}
          onDismiss={dismiss}
          onViewResults={openNotification}
        />
      );
    }
    case "account_role_changed": {
      const content = current.properties.content as AccountNotificationData;
      return (
        <RoleChangedPopup
          key={current.id}
          isOpen
          previousRole={(content.previousRole as UserRole | undefined) ?? null}
          newRole={(content.newRole as UserRole | undefined) ?? null}
          onDismiss={dismiss}
          onNavigate={goTo}
        />
      );
    }
    default:
      return null;
  }
};

// Nada de popup antes do app estar pronto (mesmo gate do EventProgressToastController).
const NotificationPopupController: React.FC = () => {
  const appReady = useAppReady();
  return appReady ? (
    <Suspense fallback={null}>
      <NotificationPopups />
    </Suspense>
  ) : null;
};

export default NotificationPopupController;
