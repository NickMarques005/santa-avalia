import { useCallback, useState } from "react";
import { Activity, EventActivity } from "@/features/activities/types/activity.types";
import { downloadMyActivitiesCSV } from "@/features/activities/helpers/myActivity.helpers";
import { LuCheck } from "react-icons/lu";

interface UseMyActivityActionsOptions {
  filteredActivities: Activity[];
  unreadCount: number;
  onMarkAsRead: (activity: Activity) => void;
  onMarkAllAsRead: () => void;
  onOpenResource: (activity: Activity) => void;
  onOpenActorProfile: (activity: EventActivity) => void;
}

export function useMyActivityActions({
  filteredActivities,
  unreadCount,
  onMarkAsRead,
  onMarkAllAsRead,
  onOpenResource,
  onOpenActorProfile,
}: UseMyActivityActionsOptions) {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleMarkAllRead = useCallback(() => {
    if (unreadCount === 0) return;
    setIsConfirmOpen(true);
  }, [unreadCount]);

  const confirmMarkAllRead = useCallback(async () => {
    setIsConfirming(true);
    try {
      await onMarkAllAsRead();
      setIsConfirmOpen(false);
    } finally {
      setIsConfirming(false);
    }
  }, [onMarkAllAsRead]);

  const handleMarkAsRead = useCallback(
    (activity: Activity) => onMarkAsRead(activity),
    [onMarkAsRead],
  );

  const handleExport = useCallback(() => {
    downloadMyActivitiesCSV(filteredActivities);
  }, [filteredActivities]);

  const handleOpenResource = useCallback(
    (activity: Activity) => onOpenResource(activity),
    [onOpenResource],
  );
  const handleOpenActorProfile = useCallback(
    (activity: EventActivity) => onOpenActorProfile(activity),
    [onOpenActorProfile],
  );

  return {
    handleMarkAllRead,
    handleMarkAsRead,
    handleExport,
    handleOpenResource,
    handleOpenActorProfile,
    confirmationProps: {
      isOpen: isConfirmOpen,
      onClose: () => setIsConfirmOpen(false),
      onConfirm: confirmMarkAllRead,
      isLoading: isConfirming,
      title: "Marcar tudo como lido",
      description: `Isso vai marcar ${unreadCount} ${unreadCount === 1 ? "atividade" : "atividades"} como lida${unreadCount === 1 ? "" : "s"}.`,
      confirmText: "Marcar como lido",
      cancelText: "Cancelar",
      icon: LuCheck,
      scheme: "primary" as const,
    },
  };
}
