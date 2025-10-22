import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

export interface TemplatesTabBarProps {
  currentView: TemplatesTabType;
  navigateTo: (view: TemplatesTabType) => void;
};