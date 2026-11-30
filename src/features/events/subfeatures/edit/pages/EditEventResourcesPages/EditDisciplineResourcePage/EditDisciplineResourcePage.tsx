import React, { useCallback, useEffect, useMemo, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditDisciplineResourcePage.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditEventDisciplineDetail } from "@/features/events/subfeatures/edit/contexts/EditEventDisciplineDetailContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import { buildDisciplineDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventDisciplineControls } from "./hooks/useEventDisciplineControls";
import { useEventDisciplineSelection } from "./hooks/useEventDisciplineSelection";
import { useDisciplineStats } from "./hooks/useDisciplineStats";
import { useEventDisciplineActions } from "./hooks/useEventDisciplineActions";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import DisciplineCoverageSectionCard from "./components/DisciplineCoverageSectionCard/DisciplineCoverageSectionCard";
import DisciplineWithoutResponsibleSectionCard from "./components/DisciplineWithoutResponsibleSectionCard/DisciplineWithoutResponsibleSectionCard";
import RecentDisciplineActivitySectionCard from "./components/RecentDisciplineActivitySectionCard";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import type { DisciplineActivityLogEntry } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import { getEventDisciplineColumns } from "./components/EventDisciplineTableColumns/EventDisciplineTableColumns";
import EventDisciplinesSection from "./components/EventDisciplinesSection/EventDisciplinesSection";
import SuggestedDisciplineTemplatesSectionCard from "./components/SuggestedDisciplineTemplatesSectionCard";

const EditDisciplineResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { open: openEditDiscipline } = useEditEventDisciplineDetail();
  const { canManageResources } = useEventManagementPermissions(
    currentEvent?.event,
  );

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const disciplineActivitiesQuery = useGetEventActivities({
    eventId: eventId ?? "",
    scope: "discipline",
    limit: RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE,
    enabled: !!eventId,
  });
  const disciplineActivities = useMemo<DisciplineActivityLogEntry[]>(
    () =>
      (disciplineActivitiesQuery.data?.data ?? []).map((activity) => ({
        id: activity.id,
        message: activity.message,
        actorName: activity.actor?.name,
        actorAvatarUrl: activity.actor?.avatarUrl,
        createdAt: activity.createdAt,
      })),
    [disciplineActivitiesQuery.data],
  );

  // Cards do sidebar (cobertura/sem responsável) e stats representam o
  // evento inteiro — busca única sem search/filtro, limite alto (teto do
  // backend), mesmo padrão do statsQuery em EditEventMembersPage.
  const disciplinesQuery = useListEventDisciplines({ eventId, limit: 200 });
  const disciplines = useMemo(
    () => disciplinesQuery.data?.data ?? [],
    [disciplinesQuery.data],
  );

  const {
    handleDuplicateDiscipline,
    handleDeleteDiscipline,
    handleDeleteManyDisciplines,
    handleApplyTemplate,
    confirmationProps,
  } = useEventDisciplineActions({ eventId });

  const templateDisciplineService = useTemplateDisciplineService();
  const templatesQuery = templateDisciplineService.useList({ limit: 4 });
  const disciplineTemplates = useMemo(
    () => templatesQuery.data?.pages.flatMap((page) => page.data) ?? [],
    [templatesQuery.data],
  );

  const handleOpenDiscipline = useCallback(
    (discipline: EditDisciplineItem) => {
      if (!eventId) return;
      navigate(buildDisciplineDetailPath(eventId, discipline.id));
    },
    [navigate, eventId],
  );

  const {
    searchControls,
    typeFilterControls,
    linkageFilterControls,
    academicResponsibleFilterControls,
    sorterControls,
    isFilterActive,
  } = useEventDisciplineControls();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  // Volta pra primeira página sempre que busca/filtro/sort mudam (mesmo
  // padrão de EditEventMembersPage) — sem isso o usuário podia ficar preso
  // numa página que não existe mais no resultado filtrado.
  useEffect(() => {
    setPaginationModel((prev) =>
      prev.page === 0 ? prev : { ...prev, page: 0 },
    );
  }, [
    searchControls.debouncedSearch,
    typeFilterControls.selected,
    linkageFilterControls.selected,
    academicResponsibleFilterControls.selected,
    sorterControls.selected,
  ]);

  // Tabela em si — filtro/sort/paginação de verdade, tratados pelo backend
  // (ver useListEventDisciplines/discipline.services.ts)
  const tableQuery = useListEventDisciplines({
    eventId,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    type: typeFilterControls.selected,
    linkage: linkageFilterControls.selected,
    academicResponsible: academicResponsibleFilterControls.selected,
    sort: sorterControls.selected,
  });
  const filteredItems = tableQuery.data?.data ?? [];
  const filteredTotal = tableQuery.data?.total ?? 0;

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventDisciplineSelection();

  const selectedDisciplines = useMemo(
    () => disciplines.filter((d) => selection.selectedIds.has(d.id)),
    [disciplines, selection.selectedIds],
  );

  const handleBulkDelete = useCallback(() => {
    void handleDeleteManyDisciplines(selectedDisciplines)?.then(
      (succeededIds) => {
        // Só limpa a seleção inteira se todas as excluídas deram certo — se
        // alguma falhou, mantém a seleção pro usuário ver o que ainda falta.
        if (
          succeededIds &&
          succeededIds.length === selectedDisciplines.length
        ) {
          clearSelection();
        }
      },
    );
  }, [handleDeleteManyDisciplines, selectedDisciplines, clearSelection]);

  // Paginação já vem do servidor — a página atual é o próprio filteredItems.
  const pageItems = filteredItems;

  const disciplineActionHandlers = useMemo(
    () => ({
      onOpenDiscipline: handleOpenDiscipline,
      onEditDiscipline: (discipline: EditDisciplineItem) =>
        openEditDiscipline(discipline),
      onDuplicateDiscipline: handleDuplicateDiscipline,
      onDeleteDiscipline: handleDeleteDiscipline,
    }),
    [
      handleOpenDiscipline,
      openEditDiscipline,
      handleDuplicateDiscipline,
      handleDeleteDiscipline,
    ],
  );

  const columns = useMemo(
    () =>
      getEventDisciplineColumns({
        ...disciplineActionHandlers,
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(pageItems),
        isPageFullySelected: isPageFullySelected(pageItems),
        canManageResources,
      }),
    [
      disciplineActionHandlers,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      pageItems,
      canManageResources,
    ],
  );

  const stats = useDisciplineStats(disciplines);

  // Os stats do topo dependem desta query: a página espera a primeira resposta para não montar vazia
  if (useInitialLoading(disciplinesQuery)) return <EditEventPageSkeleton />;

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <EventDisciplinesSection
            items={filteredItems}
            total={filteredTotal}
            totalCount={disciplines.length}
            isFilterActive={isFilterActive}
            isLoading={tableQuery.isLoading || tableQuery.isFetching}
            searchControls={searchControls}
            typeFilterControls={typeFilterControls}
            linkageFilterControls={linkageFilterControls}
            academicResponsibleFilterControls={academicResponsibleFilterControls}
            sorterControls={sorterControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            onClearSelection={clearSelection}
            onBulkDelete={handleBulkDelete}
            canDelete={canManageResources}
            {...disciplineActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <DisciplineCoverageSectionCard disciplines={disciplines} />
          <EventPermissionGate require="canManageResources">
            <SuggestedDisciplineTemplatesSectionCard
              templates={disciplineTemplates}
              onAddTemplate={handleApplyTemplate}
            />
          </EventPermissionGate>
          <DisciplineWithoutResponsibleSectionCard
            eventId={eventId}
            onViewAll={() => academicResponsibleFilterControls.onChange("missing")}
          />
          <RecentDisciplineActivitySectionCard
            activities={disciplineActivities}
            eventId={eventId}
          />
        </SectionSidebar>
      </SectionGridItem>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SectionGrid>
  );
};

export default EditDisciplineResourcePage;
