import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";
import { TemplatesNavigationCardsProps } from "./types";
import NavigationCardToggleGroup from "@/shared/components/navigation/nav-bar/NavigationCardToggleGroup/NavigationCardToggleGroup";
import { templatesNavigationOptions } from "../../constants/templatesNavigation.options";

const TemplatesNavigationCards = ({
  currentView,
  navigateTo,
}: TemplatesNavigationCardsProps) => {
  return (
    <NavigationCardToggleGroup<TemplatesTabType>
      options={templatesNavigationOptions}
      activeTab={currentView}
      onNavigate={navigateTo}
      ariaLabel="Navegação de templates"
    />
  );
};

export default TemplatesNavigationCards;
