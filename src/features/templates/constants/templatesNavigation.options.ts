import {
  desktopTemplatesTabOptions,
  TemplatesTabType,
} from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";
import { NavigationCardOption } from "@/shared/types/components/navigation-card.types";

// Cores por tab
const templatesTabColors: Record<TemplatesTabType, string> = {
  forms: "#d62828",
  disciplines: "#7c3aed",
  reports: "#f77f00",
};

export const templatesNavigationOptions: NavigationCardOption<TemplatesTabType>[] =
  desktopTemplatesTabOptions.map((tab) => ({
    value: tab.value,
    label: tab.label,
    icon: tab.icon,
    color: templatesTabColors[tab.value],
  }));
