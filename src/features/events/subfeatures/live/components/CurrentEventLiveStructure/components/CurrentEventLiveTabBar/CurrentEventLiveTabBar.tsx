import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { CurrentEventLiveTabBarProps } from "./types";
import { currentEventLiveTabOptions } from "@/features/events/constants/currentEventLiveTab.options";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";

const CurrentEventLiveTabBar = ({
  variant = "default",
  tabbarWrapperClassName,
  tabbarClassName,
}: CurrentEventLiveTabBarProps) => {
  const { event } = useCurrentEventLive();

  const mapping = {
    dashboard: CompleteCurrentEventLivePaths.DASHBOARD,
    sessions: CompleteCurrentEventLivePaths.SESSIONS,
    projects: CompleteCurrentEventLivePaths.PROJECTS,
    evaluations: CompleteCurrentEventLivePaths.EVALUATIONS,
    settings: CompleteCurrentEventLivePaths.SETTINGS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "id",
    preserveSearch: true,
  });

  // Avaliador comum não tem canManageSettings — a aba nem aparece, em vez de
  // aparecer e negar acesso ao clicar (mesmo princípio de trava já usado no
  // resto do app: o usuário não deve descobrir a restrição só ao tentar agir).
  const visibleTabs = event?.permissions.canManageSettings
    ? currentEventLiveTabOptions
    : currentEventLiveTabOptions.filter((tab) => tab.value !== "settings");

  return (
    <HorizontalScrollSlider buttonVariant="filled">
      <BaseTabsBar
        tabs={visibleTabs}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
        tabbarWrapperClassName={tabbarWrapperClassName}
        tabbarClassName={tabbarClassName}
      />
    </HorizontalScrollSlider>
  );
};

export default CurrentEventLiveTabBar;
