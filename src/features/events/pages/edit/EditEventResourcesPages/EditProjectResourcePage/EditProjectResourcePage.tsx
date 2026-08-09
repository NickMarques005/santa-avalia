import React, { useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditProjectResourcePage.module.scss";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventProjectControls } from "./hooks/useEventProjectControls";
import { useEventProjectSelection } from "./hooks/useEventProjectSelection";
import { useProjectStats } from "./hooks/useProjectStats";
import {
  mockEditProjects,
  mockProjectAttentionItems,
} from "@/features/events/mocks/eventResourcesMockData";
import ResourceAttentionSectionCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import PublicationChecklistSectionCard from "./components/PublicationChecklistSectionCard/PublicationChecklistSectionCard";
import DisciplineDistributionSectionCard from "./components/DisciplineDistributionSectionCard/DisciplineDistributionSectionCard";
import RecentProjectActivitySectionCard from "./components/RecentProjectActivitySectionCard/RecentProjectActivitySectionCard";
import { getEventProjectColumns } from "./components/EventProjectTableColums";
import EventProjectResourceSection from "./components/EventProjectsSection";
import { mockProjectActivities } from "@/features/events/mocks/projectActivityMockData";

const EditProjectResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const {
    searchControls,
    statusFilterControls,
    disciplineFilterControls,
    disciplineOptions,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  } = useEventProjectControls(mockEditProjects);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventProjectSelection();

  const pageItems = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return filteredItems.slice(start, start + paginationModel.pageSize);
  }, [filteredItems, paginationModel]);

  const projectActionHandlers = useMemo(
    () => ({
      onOpenProject: (project: (typeof filteredItems)[number]) =>
        console.log("open", project.id),
      onEditProject: (project: (typeof filteredItems)[number]) =>
        console.log("edit", project.id),
      onDuplicateProject: (project: (typeof filteredItems)[number]) =>
        console.log("duplicate", project.id),
      onTogglePublishProject: (project: (typeof filteredItems)[number]) =>
        console.log("toggle-publish", project.id),
      onDeleteProject: (project: (typeof filteredItems)[number]) =>
        console.log("delete", project.id),
    }),
    [],
  );

  const columns = useMemo(
    () =>
      getEventProjectColumns({
        ...projectActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
      }),
    [
      projectActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
    ],
  );

  const stats = useProjectStats(mockEditProjects, mockProjectAttentionItems);

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <EventProjectResourceSection
            items={filteredItems}
            totalCount={mockEditProjects.length}
            isFilterActive={isFilterActive}
            searchControls={searchControls}
            statusFilterControls={statusFilterControls}
            disciplineFilterControls={disciplineFilterControls}
            disciplineOptions={disciplineOptions}
            sorterControls={sorterControls}
            viewToggleControls={viewToggleControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            selectedIds={selection.selectedIds}
            onToggleSelect={selection.toggle}
            onClearSelection={clearSelection}
            onOpenItem={(item) => console.log("open", item.id)}
            {...projectActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionSectionCard items={mockProjectAttentionItems} />
          <PublicationChecklistSectionCard projects={mockEditProjects} />
          <DisciplineDistributionSectionCard projects={mockEditProjects} />
          <RecentProjectActivitySectionCard activities={mockProjectActivities} />
        </SectionSidebar>
      </SectionGridItem>
    </SectionGrid>
  );
};

export default EditProjectResourcePage;
