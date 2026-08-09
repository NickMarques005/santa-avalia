import { useCallback } from "react";
import {
  EventActivity,
  EventActivityScope,
} from "@/features/activities/types/activity.types";
import { downloadActivitiesCSV } from "../helpers/event-activity.helpers";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { LuFileCheck2 } from "react-icons/lu";

interface UseEventActivityActionsParams {
  filteredActivities: EventActivity[];
  unreadCount: number;
  scopeFilter: EventActivityScope | "all";
  onMarkAsRead: (activity: EventActivity) => void;
  onMarkAllAsRead: () => void;
  onOpenResource: (activity: EventActivity) => boolean;
  onOpenActorProfile: (activity: EventActivity) => boolean;
}

export function useEventActivityActions({
  filteredActivities,
  unreadCount,
  scopeFilter,
  onMarkAsRead,
  onMarkAllAsRead,
  onOpenResource,
  onOpenActorProfile,
}: UseEventActivityActionsParams) {
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const handleMarkAllRead = useCallback(() => {
    if (unreadCount === 0) return;

    confirmAndRun(() => onMarkAllAsRead(), {
      title: "Marcar tudo como lido",
      description: (
        <>
          Deseja marcar <strong>{unreadCount}</strong>{" "}
          {unreadCount === 1 ? "atividade" : "atividades"} como lida
          {unreadCount === 1 ? "" : "s"}?
        </>
      ),
      confirmText: "Marcar como lido",
      cancelText: "Cancelar",
      danger: false,
      icon: LuFileCheck2,
    });
  }, [unreadCount, onMarkAllAsRead, confirmAndRun]);

  const handleExport = useCallback(() => {
    const timestamp = new Date().toISOString().split("T")[0];
    const scopeText = scopeFilter !== "all" ? `-${scopeFilter}` : "";
    const filename = `atividades-evento${scopeText}-${timestamp}.csv`;
    downloadActivitiesCSV(filteredActivities, filename);
  }, [filteredActivities, scopeFilter]);

  const handleOpenResource = useCallback(
    (activity: EventActivity) => {
      const navigated = onOpenResource(activity);
      if (!navigated) {
        console.warn(
          "Sem rota de destino para esta atividade:",
          activity.scope,
          activity.resources,
        );
      }
    },
    [onOpenResource],
  );

  const handleOpenActorProfile = useCallback(
    (activity: EventActivity) => {
      const navigated = onOpenActorProfile(activity);
      if (!navigated) {
        console.warn(
          "Ator sem username navegável nesta atividade:",
          activity.actor,
        );
      }
    },
    [onOpenActorProfile],
  );

  return {
    handleMarkAllRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    handleMarkAsRead: onMarkAsRead,
    confirmationProps,
  };
}