import { useMemo } from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { CurrentEventEditTabBarProps } from "./types";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { currentEventEditTabOptions } from "@/features/events/constants/currentEventEditTab.options";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";

const CurrentEventEditTabBar = ({
  variant = "default",
}: CurrentEventEditTabBarProps) => {
  const mapping = {
    general: CompleteCurrentEventEditPaths.GENERAL,
    resources: CompleteCurrentEventEditPaths.RESOURCES,
    info: CompleteCurrentEventEditPaths.INFO,
    sessions: CompleteCurrentEventEditPaths.SESSIONS,
    members: CompleteCurrentEventEditPaths.MEMBERS,
    tasks: CompleteCurrentEventEditPaths.TASKS,
    activities: CompleteCurrentEventEditPaths.ACTIVITIES,
    settings: CompleteCurrentEventEditPaths.SETTINGS,
    management: CompleteCurrentEventEditPaths.MANAGEMENT,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  // A aba "Gestão" só aparece pra quem tem alguma ação disponível ali
  // (duplicar/arquivar/excluir) — não faz sentido exibir uma aba cheia de
  // ações que ninguém pode executar.
  const { currentEvent } = useCurrentEditEvent();
  const { hasAnyManagementAccess, canManageSettings } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const visibleTabs = useMemo(
    () =>
      currentEventEditTabOptions.filter((opt) => {
        if (opt.value === "management") return hasAnyManagementAccess;
        if (opt.value === "settings") return canManageSettings;
        return true;
      }),
    [hasAnyManagementAccess, canManageSettings],
  );

  return (
    <HorizontalScrollSlider buttonVariant={"ghost"} iconColor="white">
      <BaseTabsBar
        tabs={visibleTabs}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
      />
    </HorizontalScrollSlider>
  );
};

export default CurrentEventEditTabBar;
