import React, { useMemo, useState } from "react";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditOverviewResourcePage.module.scss";
import { LuClock, LuTrendingUp, LuUserCheck } from "react-icons/lu";
import { TbCubeSpark } from "react-icons/tb";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceActivityTimelineCard from "./components/ResourceActivityTimelineSectionCard/ResourceActivityTimelineSectionCard";
import LinkageGapsCard from "./components/LinkageGapsSectionCard/LinkageGapsSectionCard";
import EventResourceCompositionCard from "./components/EventResourceCompositionSectionCard/EventResourceCompositionSectionCard";
import {
  mockResourceAttentionItems,
  mockResourceOverviewItems,
  mockResourceStats,
  mockEditProjects,
  mockLinkageGapItems,
  mockResourceComposition,
} from "@/features/events/mocks/eventResourcesMockData";
import ResourceStatCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsGrid/components/ResourceStatCard";
import ResourceStatsGrid from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsGrid";
import ResourceAttentionCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import EventResourcesSection from "./components/EventResourcesSection/EventResourcesSection";
import { getEventResourcesColumns } from "./components/EventResourcesTableColumns/EventResourcesTableColumns";
import { useOverviewResourceSelection } from "./hooks/useOverviewResourceSelection";
import { useResourcesTableControls } from "./hooks/useEventResourcesControls";

const EditOverviewResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const {
    searchControls,
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    isFilterActive,
    filteredItems,
  } = useResourcesTableControls(mockResourceOverviewItems);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useOverviewResourceSelection();

  const pageItems = useMemo(() => {
    const start = paginationModel.page * paginationModel.pageSize;
    return filteredItems.slice(start, start + paginationModel.pageSize);
  }, [filteredItems, paginationModel]);

  const resourceActionHandlers = useMemo(
    () => ({
      onPrimaryAction: (item: (typeof filteredItems)[number]) =>
        console.log("primary-action", item.id),
      onSecondaryAction: (item: (typeof filteredItems)[number]) =>
        console.log("secondary-action", item.id),
      onEdit: (item: (typeof filteredItems)[number]) =>
        console.log("edit", item.id),
      onDuplicate: (item: (typeof filteredItems)[number]) =>
        console.log("duplicate", item.id),
      onDelete: (item: (typeof filteredItems)[number]) =>
        console.log("delete", item.id),
    }),
    [],
  );

  const columns = useMemo(
    () =>
      getEventResourcesColumns({
        ...resourceActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
      }),
    [
      resourceActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
    ],
  );

  const pendingEvaluations = useMemo(
    () =>
      mockEditProjects.reduce(
        (sum, p) => sum + (p.pendingEvaluationsCount ?? 0),
        0,
      ),
    [],
  );

  const stats = useMemo(
    () => [
      {
        icon: TbCubeSpark,
        value: mockResourceStats.totalResources,
        label: "recursos no total",
      },
      {
        icon: LuClock,
        value: mockResourceStats.pendingReview,
        label: "pendentes de revisão",
      },
      {
        icon: LuTrendingUp,
        value: mockResourceStats.updatedThisWeek,
        label: "atualizados esta semana",
      },
      {
        icon: LuUserCheck,
        value: pendingEvaluations,
        label: "avaliações pendentes",
      },
    ],
    [pendingEvaluations],
  );

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsGrid>
            {stats.map((stat) => (
              <ResourceStatCard key={stat.label} {...stat} />
            ))}
          </ResourceStatsGrid>

          <ResourceActivityTimelineCard />

          <EventResourcesSection
            items={filteredItems}
            totalCount={mockResourceStats.totalResources}
            isFilterActive={isFilterActive}
            searchControls={searchControls}
            typeFilterControls={typeFilterControls}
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
            {...resourceActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionCard items={mockResourceAttentionItems} />
          <LinkageGapsCard items={mockLinkageGapItems} />
          <EventResourceCompositionCard data={mockResourceComposition} />
        </SectionSidebar>
      </SectionGridItem>
    </SectionGrid>
  );
};

export default EditOverviewResourcePage;
