import React, { useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditFormResourcePage.module.scss";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventFormControls } from "./hooks/useEventFormControls";
import { useEventFormSelection } from "./hooks/useEventFormSelection";
import { useFormStats } from "./hooks/useFormStats";
import {
  mockEditForms,
  mockFormAttentionItems,
  mockFormActivities,
} from "@/features/events/mocks/eventResourcesMockData";
import ResourceAttentionSectionCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import FormStatusSectionCard from "./components/FormStatusSectionCard/FormStatusSectionCard";
import RecentFormActivitySectionCard from "./components/RecentFormActivitySectionCard/RecentFormActivitySectionCard";
import SuggestedFormTemplatesRow from "./components/SuggestedFormTemplatesRow/SuggestedFormTemplatesRow";
import { getEventFormColumns } from "./components/EventFormTableColumns/EventFormTableColumns";
import EventFormsSection from "./components/EventFormsSection/EventFormsSection";
import { mockFormTemplates } from "./mocks/formTemplateMockData";

const EditFormResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const {
    searchControls,
    statusFilterControls,
    projectFilterControls,
    projectOptions,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  } = useEventFormControls(mockEditForms);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventFormSelection();

  const pageItems = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return filteredItems.slice(start, start + paginationModel.pageSize);
  }, [filteredItems, paginationModel]);

  const formActionHandlers = useMemo(
    () => ({
      onOpenForm: (form: (typeof filteredItems)[number]) =>
        console.log("open", form.id),
      onEditForm: (form: (typeof filteredItems)[number]) =>
        console.log("edit", form.id),
      onDuplicateForm: (form: (typeof filteredItems)[number]) =>
        console.log("duplicate", form.id),
      onArchiveForm: (form: (typeof filteredItems)[number]) =>
        console.log("archive", form.id),
      onDeleteForm: (form: (typeof filteredItems)[number]) =>
        console.log("delete", form.id),
    }),
    [],
  );

  const columns = useMemo(
    () =>
      getEventFormColumns({
        ...formActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
      }),
    [
      formActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
    ],
  );

  const stats = useFormStats(mockEditForms);

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <div className={styles.content}>
            <EventFormsSection
              items={filteredItems}
              totalCount={mockEditForms.length}
              isFilterActive={isFilterActive}
              searchControls={searchControls}
              statusFilterControls={statusFilterControls}
              projectFilterControls={projectFilterControls}
              projectOptions={projectOptions}
              sorterControls={sorterControls}
              viewToggleControls={viewToggleControls}
              columns={columns}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              selectedCount={selection.count}
              onClearSelection={clearSelection}
              onOpenItem={(item) => console.log("open", item.id)}
              {...formActionHandlers}
            />

            <SuggestedFormTemplatesRow
              templates={mockFormTemplates}
              onSelectTemplate={(template) =>
                console.log("usar template", template.id)
              }
              onViewLibrary={() => console.log("ver biblioteca completa")}
            />
          </div>
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionSectionCard items={mockFormAttentionItems} />
          <RecentFormActivitySectionCard activities={mockFormActivities} />
          <FormStatusSectionCard forms={mockEditForms} />
        </SectionSidebar>
      </SectionGridItem>
    </SectionGrid>
  );
};

export default EditFormResourcePage;
