import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

export interface TemplatesNavigationCardsProps {
  currentView: TemplatesTabType;
  navigateTo: (tab: TemplatesTabType) => void;
}