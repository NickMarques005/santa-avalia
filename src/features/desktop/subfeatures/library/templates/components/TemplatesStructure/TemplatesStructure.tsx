import React, { ReactNode } from "react";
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

export interface TemplatesStructureRenderProps {
  search: string;
}

export interface TemplatesStructureProps {
  children: (props: TemplatesStructureRenderProps) => ReactNode;
}

const TemplatesStructure: React.FC<TemplatesStructureProps> = ({
  children,
}) => {
  const { currentTab, navigateTo } = useTemplateNavigation();
  const search = useTemplateSearch();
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
      {children({ search: search.debouncedValue })}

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
