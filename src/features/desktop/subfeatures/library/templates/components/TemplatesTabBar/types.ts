import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

export interface TemplatesTabBarProps {
  currentView: TemplatesTabType;
  navigateTo: (view: TemplatesTabType) => void;
};