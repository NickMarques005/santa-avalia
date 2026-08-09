import { FilesTabType } from "@/features/desktop/constants/desktopFilesTab.options";

export interface FilesTabBarProps {
  currentView: FilesTabType;
  navigateTo: (view: FilesTabType) => void;
}