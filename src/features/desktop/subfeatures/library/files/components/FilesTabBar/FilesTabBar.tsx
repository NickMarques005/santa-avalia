import {
  desktopFilesTabOptions,
  FilesTabType,
} from "@/features/desktop/constants/desktopFilesTab.options";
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
