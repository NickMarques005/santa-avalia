import React, { useMemo } from "react";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { useTabRouteNavigation } from "@/shared/hooks/navigation/tabs/useTabRouteNavigation";
import { TabOption } from "@/shared/types/components/tab.types";
import { eventTabPath } from "@/features/main/constants/publicEventPaths";
import { usePublicEventDetails } from "@/features/main/contexts/PublicEventDetailsContext";
import { LuBookOpen, LuFolderOpen, LuInfo, LuUsers } from "react-icons/lu";

type PublicEventTab = "details" | "disciplines" | "projects" | "collaborators";

const ALL_EVENT_DETAIL_TABS: TabOption<PublicEventTab>[] = [
  { label: "Detalhes", value: "details", icon: LuInfo },
  { label: "Disciplinas", value: "disciplines", icon: LuBookOpen },
  { label: "Projetos", value: "projects", icon: LuFolderOpen },
  { label: "Colaboradores", value: "collaborators", icon: LuUsers },
];

const PublicEventDetailsTabBar: React.FC = () => {
  const { slug, eventDetails } = usePublicEventDetails();

  // O organizador escolhe o que a página pública mostra (`display.*`): aba escondida some da barra, e a URL direta
  // dela redireciona para "Detalhes" (cada página trata o seu redirect).
  const display = eventDetails?.display;
  const tabs = useMemo(
    () =>
      ALL_EVENT_DETAIL_TABS.filter((tab) => {
        if (tab.value === "disciplines") return display?.showDisciplines !== false;
        if (tab.value === "projects") return display?.showProjects !== false;
        if (tab.value === "collaborators") return display?.showMembers !== false;
        return true;
      }),
    [display?.showDisciplines, display?.showProjects, display?.showMembers],
  );

  // Paths montados com o slug da URL (não o canônico): é o que `useTabRouteNavigation` procura no pathname.
  const urlSlug = slug ?? "";
  const mapping = {
    details: eventTabPath.details(urlSlug),
    disciplines: eventTabPath.disciplines(urlSlug),
    projects: eventTabPath.projects(urlSlug),
    collaborators: eventTabPath.collaborators(urlSlug),
  } as const;

  const { activeTab, onTabChange } = useTabRouteNavigation(mapping, {
    // Detecta a tab ativa pelo último segmento da URL
    idParamName: "slug",
    preserveSearch: true,
  });

  return (
    <HorizontalScrollSlider buttonVariant="ghost">
      <BaseTabsBar tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} variant="default" />
    </HorizontalScrollSlider>
  );
};

export default PublicEventDetailsTabBar;
