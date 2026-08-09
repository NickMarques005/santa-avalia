import React, { useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditDisciplineResourcePage.module.scss";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventDisciplineControls } from "./hooks/useEventDisciplineControls";
import { useEventDisciplineSelection } from "./hooks/useEventDisciplineSelection";
import { useDisciplineStats } from "./hooks/useDisciplineStats";
import { mockEditDisciplines } from "@/features/events/mocks/eventResourcesMockData";
import DisciplineCoverageSectionCard from "./components/DisciplineCoverageSectionCard/DisciplineCoverageSectionCard";
import DisciplineWithoutResponsibleSectionCard from "./components/DisciplineWithoutResponsibleSectionCard/DisciplineWithoutResponsibleSectionCard";
import { getEventDisciplineColumns } from "./components/EventDisciplineTableColumns/EventDisciplineTableColumns";
import EventDisciplinesSection from "./components/EventDisciplinesSection/EventDisciplinesSection";
import SuggestedDisciplineTemplatesSectionCard from "./components/SuggestedDisciplineTemplatesSectionCard";
import { mockDisciplineTemplates } from "./mocks/disciplineTemplateMockData";

const EditDisciplineResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const {
    searchControls,
    typeFilterControls,
    linkageFilterControls,
    sorterControls,
    isFilterActive,
    filteredItems,
  } = useEventDisciplineControls(mockEditDisciplines);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventDisciplineSelection();

  const pageItems = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return filteredItems.slice(start, start + paginationModel.pageSize);
  }, [filteredItems, paginationModel]);

  const disciplineActionHandlers = useMemo(
    () => ({
      onOpenDiscipline: (discipline: (typeof filteredItems)[number]) =>
        console.log("open", discipline.id),
      onEditDiscipline: (discipline: (typeof filteredItems)[number]) =>
        console.log("edit", discipline.id),
      onDuplicateDiscipline: (discipline: (typeof filteredItems)[number]) =>
        console.log("duplicate", discipline.id),
      onDeleteDiscipline: (discipline: (typeof filteredItems)[number]) =>
        console.log("delete", discipline.id),
    }),
    [],
  );

  const columns = useMemo(
    () =>
      getEventDisciplineColumns({
        ...disciplineActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
      }),
    [
      disciplineActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
    ],
  );

  const stats = useDisciplineStats(mockEditDisciplines);

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <EventDisciplinesSection
            items={filteredItems}
            totalCount={mockEditDisciplines.length}
            isFilterActive={isFilterActive}
            searchControls={searchControls}
            typeFilterControls={typeFilterControls}
            linkageFilterControls={linkageFilterControls}
            sorterControls={sorterControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            onClearSelection={clearSelection}
            {...disciplineActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <DisciplineCoverageSectionCard disciplines={mockEditDisciplines} />
          <SuggestedDisciplineTemplatesSectionCard
            templates={mockDisciplineTemplates}
            onAddTemplate={(template) =>
              console.log("aplicar template", template.id)
            }
          />
          <DisciplineWithoutResponsibleSectionCard
            disciplines={mockEditDisciplines}
          />
        </SectionSidebar>
      </SectionGridItem>
    </SectionGrid>
  );
};

export default EditDisciplineResourcePage;
