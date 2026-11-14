import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import styles from "./TemplatesStructure.module.scss";
import TemplatesHeader from "../TemplatesHeader";
import TemplatesToolbar from "../shared/TemplatesToolbar";
import { useTemplateNavigation } from "../../hooks/useTemplateNavigation";
import { useTemplateSearch } from "../../hooks/useTemplateSearch";
import { useTemplateActions } from "../../hooks/useTemplateActions";
import RecentlyUsedTemplatesSlider from "../RecentlyUsedTemplatesSlider";
import TemplatesNavigationCards from "@/features/templates/components/TemplatesNavigationCards";
import CreateFormTemplateFloatingPanel from "@/features/templates/components/form/CreateFormTemplateFloatingPanel";
import CreateDisciplineTemplateFloatingPanel from "@/features/templates/components/discipline/CreateDisciplineTemplateFloatingPanel";
import ReportTemplateFloatingPanel from "@/features/templates/components/report/ReportTemplateFloatingPanel";
import DisciplineTemplateDetailsSidebar from "@/features/templates/components/discipline/DisciplineTemplateDetailsSidebar";
import AddFormTemplateToEventsFloatingPanel from "@/features/templates/components/form/AddFormTemplateToEventsFloatingPanel";
import AddTemplateToEventsFloatingPanel from "@/features/templates/components/AddTemplateToEventsFloatingPanel";
import type { TemplatesOutletContext } from "./templatesOutlet";

// Moldura das abas de modelos (formulários, disciplinas, relatórios): slider de recentes, toolbar com a busca,
// cards de navegação e os painéis de criar/usar. A página da aba entra pelo <Outlet/> e lê a busca do contexto.
const TemplatesStructure: React.FC = () => {
  const { currentTab, navigateTo } = useTemplateNavigation();
  const search = useTemplateSearch();

  // Cada aba começa sem busca. Ajusta no próprio render (não em efeito) para a página nova nunca receber o termo antigo.
  const [searchTab, setSearchTab] = useState(currentTab);
  if (searchTab !== currentTab) {
    setSearchTab(currentTab);
    search.clear();
  }
  const outletContext: TemplatesOutletContext = {
    // Campo vazio já vale vazio, sem esperar o debounce do termo apagado.
    search: search.value ? search.debouncedValue : "",
  };
  const {
    onCreateTemplateType,
    isCreateFormTemplateOpen,
    closeCreateFormTemplate,
    isCreateDisciplineTemplateOpen,
    closeCreateDisciplineTemplate,
    isCreateReportTemplateOpen,
    closeCreateReportTemplate,
    onManageAction,
    recentTemplates,
    isLoadingRecentTemplates,
    onOpenRecentTemplate,
    isDisciplineViewOpen,
    disciplineViewTemplate,
    closeDisciplineView,
    onUseRecentTemplateInEvent,
    addFormTemplateTarget,
    addDisciplineTemplateTarget,
    closeUseInEvent,
  } = useTemplateActions();

  return (
    <ScreenFrame header={<TemplatesHeader />}>
      <RecentlyUsedTemplatesSlider
        items={recentTemplates}
        loading={isLoadingRecentTemplates}
        onOpen={onOpenRecentTemplate}
        onUseInEvent={onUseRecentTemplateInEvent}
      />

      <div className={styles.topRow}>
        <TemplatesToolbar
          currentView={currentTab}
          search={search}
          onCreateTemplateType={onCreateTemplateType}
          onManageAction={onManageAction}
        />

        <div className={styles.tabsContainer}>
          <TemplatesNavigationCards
            currentView={currentTab}
            navigateTo={navigateTo}
          />
        </div>
      </div>
      <Outlet context={outletContext} />

      <CreateFormTemplateFloatingPanel isOpen={isCreateFormTemplateOpen} onClose={closeCreateFormTemplate} />
      <CreateDisciplineTemplateFloatingPanel
        isOpen={isCreateDisciplineTemplateOpen}
        onClose={closeCreateDisciplineTemplate}
      />
      <ReportTemplateFloatingPanel isOpen={isCreateReportTemplateOpen} onClose={closeCreateReportTemplate} />

      <DisciplineTemplateDetailsSidebar
        open={isDisciplineViewOpen}
        onClose={closeDisciplineView}
        template={disciplineViewTemplate}
      />
      <AddFormTemplateToEventsFloatingPanel template={addFormTemplateTarget} onClose={closeUseInEvent} />
      <AddTemplateToEventsFloatingPanel template={addDisciplineTemplateTarget} onClose={closeUseInEvent} />
    </ScreenFrame>
  );
};

export default TemplatesStructure;
