import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { CurrentEventEditTabBarProps } from "./types";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { currentEventEditTabOptions } from "@/shared/constants/options/tabs/event/currentEventEditTab.options";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";

const CurrentEventEditTabBar = ({
  variant = "default",
}: CurrentEventEditTabBarProps) => {
  const mapping = {
    general: CompleteCurrentEventEditPaths.GENERAL,
    resources: CompleteCurrentEventEditPaths.RESOURCES,
    info: CompleteCurrentEventEditPaths.INFO,
    members: CompleteCurrentEventEditPaths.MEMBERS,
    chat: CompleteCurrentEventEditPaths.CHAT,
    tasks: CompleteCurrentEventEditPaths.TASKS,
    activities: CompleteCurrentEventEditPaths.ACTIVITIES,
    settings: CompleteCurrentEventEditPaths.SETTINGS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  return (
    <HorizontalScrollSlider buttonVariant={"ghost"} iconColor="white">
      <BaseTabsBar
        tabs={currentEventEditTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
      />
    </HorizontalScrollSlider>
  );
};

export default CurrentEventEditTabBar;
