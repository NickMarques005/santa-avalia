import { FilesTabType } from "@/shared/constants/options/tabs/archives/desktopFilesTab.options";

export interface FilesTabBarProps {
  currentView: FilesTabType;
  navigateTo: (view: FilesTabType) => void;
}