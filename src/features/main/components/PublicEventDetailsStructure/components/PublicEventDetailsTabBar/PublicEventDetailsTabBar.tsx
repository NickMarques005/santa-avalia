import React, { ReactNode } from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import { TabOption } from "@/shared/types/components/tab.types";
import { eventTabPath } from "@/shared/constants/paths/main/publicEventPaths";
import { usePublicEventDetails } from "@/features/main/contexts/PublicEventDetailsContext";
import { LuBookOpen, LuFolderOpen, LuInfo, LuUsers } from "react-icons/lu";
type PublicEventTab = "details" | "disciplines" | "projects" | "collaborators";
const EVENT_DETAIL_TABS: TabOption<PublicEventTab>[] = [{
  label: "Detalhes",
  value: "details",
  iconName: <LuInfo color="currentColor" />
}, {
  label: "Disciplinas",
  value: "disciplines",
  iconName: <LuBookOpen color="currentColor" />
}, {
  label: "Projetos",
  value: "projects",
  iconName: <LuFolderOpen color="currentColor" />
}, {
  label: "Colaboradores",
  value: "collaborators",
  iconName: <LuUsers color="currentColor" />
}];
const PublicEventDetailsTabBar: React.FC = () => {
  const {
    eventId,
    eventDetails
  } = usePublicEventDetails();

  // Aguarda os dados do evento para montar os paths corretos
  // enquanto carrega, activeTab ainda funciona via URL
  const name = eventDetails?.name ?? "";
  const id = eventId ?? "";
  const mapping = {
    details: eventTabPath.details(name, id),
    disciplines: eventTabPath.disciplines(name, id),
    projects: eventTabPath.projects(name, id),
    collaborators: eventTabPath.collaborators(name, id)
  } as const;
  const {
    activeTab,
    onTabChange
  } = useTabRouteNavigation(mapping, {
    // Detecta a tab ativa pelo último segmento da URL
    idParamName: "slug",
    preserveSearch: true
  });
  return <HorizontalScrollSlider buttonVariant="ghost">
      <BaseTabsBar tabs={EVENT_DETAIL_TABS} activeTab={activeTab} onTabChange={onTabChange} variant="default" />
    </HorizontalScrollSlider>;
};
export default PublicEventDetailsTabBar;