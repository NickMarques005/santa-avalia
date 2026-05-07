import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { CompleteCurrentEventLivePaths } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import { CurrentEventLiveTabBarProps } from "./types";
import { currentEventLiveTabOptions } from "@/shared/constants/options/tabs/event/currentEventLiveTab.options";

const CurrentEventLiveTabBar = ({
  variant = "default",
}: CurrentEventLiveTabBarProps) => {
  const mapping = {
    dashboard: CompleteCurrentEventLivePaths.ROOT, // ROOT já é o dashboard
    projects: CompleteCurrentEventLivePaths.PROJECTS,
    evaluations: CompleteCurrentEventLivePaths.EVALUATIONS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  return (
    <HorizontalScrollSlider buttonVariant="filled">
      <BaseTabsBar
        tabs={currentEventLiveTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
      />
    </HorizontalScrollSlider>
  );
};

export default CurrentEventLiveTabBar;
