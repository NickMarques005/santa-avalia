import React, { lazy, Suspense } from "react";
import { useKickoffPopupStore } from "@/app/stores/kickoff-popup/kickoffPopup.store";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { useGetEventProgress } from "@/features/events/services/useGetEventProgress.api";
import { EVENT_SETUP_TASKS } from "@/features/events/constants/eventMainTasks.constants";

const KickoffPopup = lazy(() => import("../../components/KickoffPopup"));

const KickoffPopupController: React.FC = () => {
  const payload = useKickoffPopupStore((s) => s.payload);
  const close = useKickoffPopupStore((s) => s.close);
  const { navigateToEventEditRoot } = useEventNavigation();
  const { navigateTo } = useNavigationHelper();

  // Só quem entrou num evento já em andamento precisa do resumo do que foi feito.
  const isEventJoin = payload?.kind === "event" && payload.mode === "joined";
  const { data: progressData } = useGetEventProgress({ id: isEventJoin ? payload.id : null });
  const statuses = progressData?.data.taskStatuses;
  const progress = isEventJoin && statuses
    ? {
        done: EVENT_SETUP_TASKS.filter((task) => statuses[task.key]).length,
        total: EVENT_SETUP_TASKS.length,
        closed: Boolean(statuses.closed),
      }
    : null;

  if (!payload) return null;

  const start = () => {
    close();
    if (!payload.openOnStart) return;
    if (payload.kind === "event") navigateToEventEditRoot(payload.id);
    else navigateTo(presentationPath(payload.id));
  };

  return (
    <Suspense fallback={null}>
      <KickoffPopup
        key={`${payload.kind}-${payload.id}`}
        isOpen
        kind={payload.kind}
        mode={payload.mode}
        id={payload.id}
        name={payload.name}
        imageUrl={payload.imageUrl}
        onDismiss={close}
        onStart={start}
        progress={progress}
        onNavigate={(path) => {
          close();
          navigateTo(path);
        }}
      />
    </Suspense>
  );
};

export default KickoffPopupController;
