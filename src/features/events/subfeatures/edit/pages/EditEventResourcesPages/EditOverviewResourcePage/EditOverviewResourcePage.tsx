import React, { useCallback, useEffect, useMemo, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditOverviewResourcePage.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import {
  buildProjectDetailPath,
  buildDisciplineDetailPath,
  buildFormDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { LuClock, LuTrendingUp, LuLayers } from "react-icons/lu";
import { TbCubeSpark } from "react-icons/tb";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceActivityTimelineCard from "./components/ResourceActivityTimelineSectionCard/ResourceActivityTimelineSectionCard";
import LinkageGapsCard from "./components/LinkageGapsSectionCard/LinkageGapsSectionCard";
import EventResourceCompositionCard from "./components/EventResourceCompositionSectionCard/EventResourceCompositionSectionCard";
import ResourceStatCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsGrid/components/ResourceStatCard";
import ResourceStatsGrid from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsGrid";
import ResourceAttentionCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import EventResourcesSection from "./components/EventResourcesSection/EventResourcesSection";
import { getEventResourcesColumns } from "./components/EventResourcesTableColumns/EventResourcesTableColumns";
import { useOverviewResourceSelection } from "./hooks/useOverviewResourceSelection";
import { useResourcesTableControls } from "./hooks/useEventResourcesControls";
import { useOverviewResourceActions } from "./hooks/useOverviewResourceActions";
import { useListEventResources, UnifiedResourceEntry } from "./services/useListEventResources.api";
import { useGetResourceOverviewSummary } from "./services/useGetResourceOverviewSummary.api";
import { mapUnifiedResourceToOverviewItem } from "./helpers/mapUnifiedResourceToOverviewItem";
import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { getResourceTypeFilterOptions } from "./constants/resourceTypeFilter.options";
import useEvaluationNavigation from "@/shared/hooks/navigation/nav-types/useEvaluationNavigation";
import useReportActions from "@/features/reports/hooks/useReportActions";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

const EditOverviewResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();
  const navigate = useNavigate();
  const { navigateToViewEvaluation } = useEvaluationNavigation();
  const { handleDownload: downloadReport } = useReportActions();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { canManageResources, canManageForms } = useEventManagementPermissions(currentEvent?.event);

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const handleOpenItem = useCallback(
    (item: ResourceOverviewItem) => {
      if (!eventId) return;
      switch (item.kind) {
        case "project":
          navigate(buildProjectDetailPath(eventId, item.id));
          break;
        case "discipline":
          navigate(buildDisciplineDetailPath(eventId, item.id));
          break;
        case "form":
          navigate(buildFormDetailPath(eventId, item.id));
          break;
        case "evaluation":
          navigateToViewEvaluation(item.id);
          break;
        case "report":
          navigate(`${CompleteDesktopPaths.LIBRARY_REPORTS}/${item.id}`);
          break;
        default:
          break;
      }
    },
    [navigate, navigateToViewEvaluation, eventId],
  );

  const {
    searchControls,
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  } = useResourcesTableControls();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 24,
  });

  // Volta para a página 1 quando busca, tipo, ordenação ou atenção mudam (como em EditProjectResourcePage).
  useEffect(() => {
    setPaginationModel((prev) => (prev.page === 0 ? prev : { ...prev, page: 0 }));
  }, [
    searchControls.debouncedSearch,
    typeFilterControls.selected,
    sorterControls.selected,
    attentionFilterControls.selected,
  ]);

  // No grid o pageSize é sempre GRID_PAGE_SIZE, pra fechar as linhas.
  const viewMode = viewToggleControls.selected ?? "list";
  useEffect(() => {
    if (viewMode === "grid" && paginationModel.pageSize !== GRID_PAGE_SIZE) {
      setPaginationModel((prev) => ({ ...prev, pageSize: GRID_PAGE_SIZE, page: 0 }));
    }
  }, [viewMode, paginationModel.pageSize]);

  const summaryQuery = useGetResourceOverviewSummary(eventId);
  const { stats, composition, linkageGaps, attentionItems } = summaryQuery.data;

  // "Em atenção" não é um filtro real no backend (attentionItems vem pronto
  // do resumo acima) — quando ativo, busca um recorte maior já filtrado por
  // search/tipo/sort, e filtra + pagina client-side em cima dele contra o
  // conjunto de ids em attentionItems (mesmo padrão de isAttentionFilterActive
  // em EditFormResourcePage/EditProjectResourcePage).
  const isAttentionFilterActive = attentionFilterControls.selected === "attention";
  const attentionKeySet = useMemo(
    () => new Set(attentionItems.map((item) => `${item.kind}:${item.id}`)),
    [attentionItems],
  );

  const resourcesQuery = useListEventResources({
    eventId,
    page: isAttentionFilterActive ? 1 : paginationModel.page + 1,
    limit: isAttentionFilterActive ? 100 : paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    kind: typeFilterControls.selected,
    sort: sorterControls.selected,
  });

  const entries = useMemo(() => resourcesQuery.data?.data ?? [], [resourcesQuery.data]);

  const attentionFilteredEntries = useMemo(
    () => entries.filter((entry) => attentionKeySet.has(`${entry.kind}:${entry.item.id}`)),
    [entries, attentionKeySet],
  );

  const effectiveEntries = isAttentionFilterActive ? attentionFilteredEntries : entries;

  const total = isAttentionFilterActive
    ? attentionFilteredEntries.length
    : resourcesQuery.data?.total ?? 0;

  const entriesById = useMemo(() => {
    const map = new Map<string, UnifiedResourceEntry>();
    entries.forEach((entry) => map.set(entry.item.id, entry));
    return map;
  }, [entries]);

  const pageItems = useMemo(() => {
    if (!isAttentionFilterActive) return effectiveEntries.map(mapUnifiedResourceToOverviewItem);
    const start = paginationModel.page * paginationModel.pageSize;
    return effectiveEntries
      .slice(start, start + paginationModel.pageSize)
      .map(mapUnifiedResourceToOverviewItem);
  }, [isAttentionFilterActive, effectiveEntries, paginationModel]);

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useOverviewResourceSelection();

  const {
    handleDeleteItem,
    handleDeleteMany,
    handleDuplicateItem,
    confirmationProps,
  } = useOverviewResourceActions({
    eventId,
    resolveEntry: (id) => entriesById.get(id),
  });

  const selectedPageItems = useMemo(
    () => pageItems.filter((item) => selection.selectedIds.has(item.id)),
    [pageItems, selection.selectedIds],
  );

  const handleDeleteSelected = useCallback(() => {
    void handleDeleteMany(selectedPageItems)?.then((succeededIds) => {
      if (succeededIds && succeededIds.length === selectedPageItems.length) {
        clearSelection();
      }
    });
  }, [handleDeleteMany, selectedPageItems, clearSelection]);

  const handleSecondaryAction = useCallback(
    (item: ResourceOverviewItem) => {
      const entry = entriesById.get(item.id);
      if (entry?.kind === "report") downloadReport(entry.item);
    },
    [entriesById, downloadReport],
  );

  const resourceActionHandlers = useMemo(
    () => ({
      onPrimaryAction: handleOpenItem,
      onSecondaryAction: handleSecondaryAction,
      // "Editar" reaproveita a mesma navegação de "Abrir" — cada recurso já
      // tem sua própria edição completa na página de detalhe; não faz
      // sentido duplicar 3 superfícies de edição bespoke dentro da tabela
      // unificada.
      onEdit: handleOpenItem,
      onDuplicate: handleDuplicateItem,
      onDelete: handleDeleteItem,
    }),
    [handleOpenItem, handleSecondaryAction, handleDuplicateItem, handleDeleteItem],
  );

  const columns = useMemo(
    () =>
      getEventResourcesColumns({
        ...resourceActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
        canManageResources,
        canManageForms,
      }),
    [
      resourceActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
      canManageResources,
      canManageForms,
    ],
  );

  const typeOptions = useMemo(
    () => getResourceTypeFilterOptions(composition.map((entry) => entry.kind)),
    [composition],
  );

  const statCards = useMemo(
    () => [
      { icon: TbCubeSpark, value: stats.totalResources, label: "recursos no total" },
      { icon: LuClock, value: stats.pendingReview, label: "pendentes de revisão" },
      { icon: LuTrendingUp, value: stats.updatedThisWeek, label: "atualizados esta semana" },
      { icon: LuLayers, value: stats.resourceTypesCount, label: "tipos de recursos" },
    ],
    [stats],
  );

  // Os stats do topo dependem desta query: a página espera a primeira resposta para não montar vazia
  if (useInitialLoading(summaryQuery)) return <EditEventPageSkeleton />;

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsGrid>
            {statCards.map((stat) => (
              <ResourceStatCard key={stat.label} {...stat} />
            ))}
          </ResourceStatsGrid>

          <ResourceActivityTimelineCard eventId={eventId ?? ""} />

          <EventResourcesSection
            items={pageItems}
            totalCount={total}
            isFilterActive={isFilterActive}
            searchControls={searchControls}
            typeFilterControls={typeFilterControls}
            typeOptions={typeOptions}
            sorterControls={sorterControls}
            viewToggleControls={viewToggleControls}
            attentionFilterControls={attentionFilterControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            selectedIds={selection.selectedIds}
            onToggleSelect={selection.toggle}
            onClearSelection={clearSelection}
            onDeleteSelected={selection.count > 0 ? handleDeleteSelected : undefined}
            onOpenItem={handleOpenItem}
            isLoading={resourcesQuery.isLoading}
            {...resourceActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionCard
            items={attentionItems}
            eventId={eventId}
            onViewAll={() => attentionFilterControls.onChange("attention")}
          />
          <LinkageGapsCard items={linkageGaps} hasResources={stats.totalResources > 0} />
          <EventResourceCompositionCard data={composition} />
        </SectionSidebar>
      </SectionGridItem>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SectionGrid>
  );
};

export default EditOverviewResourcePage;
