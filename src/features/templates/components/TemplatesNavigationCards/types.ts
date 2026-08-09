import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

export interface TemplatesNavigationCardsProps {
  currentView: TemplatesTabType;
  navigateTo: (tab: TemplatesTabType) => void;
}