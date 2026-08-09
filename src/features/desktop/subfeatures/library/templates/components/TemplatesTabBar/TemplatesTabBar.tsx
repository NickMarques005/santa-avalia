import {
  desktopTemplatesTabOptions,
  TemplatesTabType,
} from "@/features/templates/constants/desktopTemplatesTab.options";
import { TemplatesTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";

const TemplatesTabBar = ({ currentView, navigateTo }: TemplatesTabBarProps) => {
  return (
    <BaseTabsBar<TemplatesTabType>
      tabs={desktopTemplatesTabOptions}
      activeTab={currentView}
      onTabChange={navigateTo}
    />
  );
};

export default TemplatesTabBar;
