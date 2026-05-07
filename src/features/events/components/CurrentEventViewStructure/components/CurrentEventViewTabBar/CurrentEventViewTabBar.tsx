import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import { CurrentEventViewTabBarProps } from "./types";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { currentEventViewTabOptions } from "@/shared/constants/options/tabs/event/currentEventViewTab.options";
import { CompleteCurrentEventViewPaths } from "@/shared/constants/paths/app/event/currentEventPaths";

const CurrentEventViewTabBar = ({
  variant = "default",
}: CurrentEventViewTabBarProps) => {
  const mapping = {
    general: CompleteCurrentEventViewPaths.GENERAL,
    projects: CompleteCurrentEventViewPaths.PROJECTS,
    members: CompleteCurrentEventViewPaths.MEMBERS,
    activities: CompleteCurrentEventViewPaths.ACTIVITIES,
    reports: CompleteCurrentEventViewPaths.REPORTS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  return (
    <HorizontalScrollSlider buttonVariant={"filled"}>
      <BaseTabsBar
        tabs={currentEventViewTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
      />
    </HorizontalScrollSlider>
  );
};

export default CurrentEventViewTabBar;
