import {
  desktopFilesTabOptions,
  FilesTabType,
} from "@/shared/constants/options/tabs/archives/desktopFilesTab.options";
import { FilesTabBarProps } from "./types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";

const FilesTabBar = ({ currentView, navigateTo }: FilesTabBarProps) => {
  return (
    <BaseTabsBar<FilesTabType>
      tabs={desktopFilesTabOptions}
      activeTab={currentView}
      onTabChange={navigateTo}
    />
  );
};

export default FilesTabBar;
