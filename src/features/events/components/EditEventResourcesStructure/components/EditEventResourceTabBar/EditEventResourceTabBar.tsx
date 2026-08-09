import React from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import {
  editResourceTabOptions,
  EditResourceTabType,
} from "@/shared/constants/options/tabs/event/editResourceTab.options";
import { CompleteCurrentEventResourcePaths } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

interface EditEventResourceTabBarProps {
  variant?: "default" | "light" | "dark" | "subtle";
}

// Tab horizontal (underline) para navegar entre os sub-recursos do evento.
// Segue exatamente o mesmo padrão de CurrentEventEditTabBar, trocando apenas
// o mapping de rotas e as opções de tab.
const EditEventResourceTabBar: React.FC<EditEventResourceTabBarProps> = ({
  variant = "subtle",
}) => {
  const mapping = {
    overview: CompleteCurrentEventResourcePaths.OVERVIEW,
    projects: CompleteCurrentEventResourcePaths.PROJECTS,
    disciplines: CompleteCurrentEventResourcePaths.DISCIPLINES,
    forms: CompleteCurrentEventResourcePaths.FORMS,
    evaluations: CompleteCurrentEventResourcePaths.EVALUATIONS,
    reports: CompleteCurrentEventResourcePaths.REPORTS,
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    idParamName: "slug",
    preserveSearch: true,
  });

  return (
    <HorizontalScrollSlider buttonVariant="ghost">
      <BaseTabsBar<EditResourceTabType>
        tabs={editResourceTabOptions}
        activeTab={activeTab}
        onTabChange={onTabChange}
        variant={variant}
      />
    </HorizontalScrollSlider>
  );
};

export default EditEventResourceTabBar;
