import React, { useCallback, useEffect, useMemo, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import { LuLink, LuLayers } from "react-icons/lu";
import styles from "./EditProjectFormLinksPage.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import {
  buildFormDetailPath,
  buildProjectDetailPath,
  buildProjectFormLinkDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useEditFormAssignment } from "@/features/events/subfeatures/edit/contexts/EditFormAssignmentContext";
import { useFormAssignmentActions } from "@/features/form/hooks/useFormAssignmentActions";
import { useListEventFormAssignments } from "@/features/form/services/form-assignment/useListEventFormAssignments.api";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { FORM_ASSIGNMENT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import { toFormAssignment } from "@/features/form/helpers/mapEventFormAssignmentItem.helper";
import { useFormLinksControls } from "./hooks/useFormLinksControls";
import { useFormLinksSelection } from "./hooks/useFormLinksSelection";
import { useMissingEvaluatorsItems } from "./hooks/useMissingEvaluatorsItems";
import { computeFormLinkAttentionMessages } from "./helpers/computeFormLinkAttentionMessages.helper";
import { getFormLinksColumns } from "./components/FormLinksTableColumns/FormLinksTableColumns";
import FormLinksSection from "./components/FormLinksSection/FormLinksSection";
import MissingEvaluatorsSectionCard from "./components/MissingEvaluatorsSectionCard";
import AddFormAssignmentsFloatingPanel from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/AddFormAssignmentsFloatingPanel";
import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";

const EditProjectFormLinksPage: React.FC = () => {
  const navigate = useNavigate();
  const { isLaptopDown } = useResponsive();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { canManageResources } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  const {
    searchControls,
    projectFilterControls,
    accessModeFilterControls,
    viewToggleControls,
    missingEvaluatorsFilterControls,
    isFilterActive,
  } = useFormLinksControls();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 16,
  });

  useEffect(() => {
    setPaginationModel((prev) =>
      prev.page === 0 ? prev : { ...prev, page: 0 },
    );
  }, [
    searchControls.debouncedSearch,
    projectFilterControls.selected,
    accessModeFilterControls.selected,
    missingEvaluatorsFilterControls.selected,
  ]);

  const viewMode = viewToggleControls.selected ?? "grid";
  useEffect(() => {
    if (
      viewMode === "grid" &&
      paginationModel.pageSize !== GRID_PAGE_SIZE
    ) {
      setPaginationModel((prev) => ({
        ...prev,
        pageSize: GRID_PAGE_SIZE,
        page: 0,
      }));
    }
  }, [viewMode, paginationModel.pageSize]);

  const isMissingEvaluatorsFilterActive =
    missingEvaluatorsFilterControls.selected === "missing-evaluators";
  // accessMode também não tem endpoint dedicado — mesmo recorte largo
  // client-side de isMissingEvaluatorsFilterActive (ver useFormLinksControls).
  const isAccessModeFilterActive = !!accessModeFilterControls.selected;
  const isClientSideFilterActive =
    isMissingEvaluatorsFilterActive || isAccessModeFilterActive;

  const formLinksQuery = useListEventFormAssignments({
    eventId,
    page: isClientSideFilterActive ? 1 : paginationModel.page + 1,
    limit: isClientSideFilterActive ? 100 : paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    projectId: projectFilterControls.selected,
  });
  const fetchedItems = useMemo(
    () => formLinksQuery.data?.data ?? [],
    [formLinksQuery.data],
  );

  const clientSideFilteredItems = useMemo(() => {
    let result = fetchedItems;
    if (isMissingEvaluatorsFilterActive) {
      result = result.filter(
        (item) => computeFormLinkAttentionMessages(item).length > 0,
      );
    }
    if (accessModeFilterControls.selected) {
      result = result.filter(
        (item) => item.accessMode === accessModeFilterControls.selected,
      );
    }
    return result;
  }, [
    fetchedItems,
    isMissingEvaluatorsFilterActive,
    accessModeFilterControls.selected,
  ]);

  const items = useMemo(() => {
    if (!isClientSideFilterActive) return fetchedItems;
    const start = paginationModel.page * paginationModel.pageSize;
    return clientSideFilteredItems.slice(start, start + paginationModel.pageSize);
  }, [
    isClientSideFilterActive,
    fetchedItems,
    clientSideFilteredItems,
    paginationModel,
  ]);

  const total = isClientSideFilterActive
    ? clientSideFilteredItems.length
    : formLinksQuery.data?.total ?? 0;

  const { items: missingEvaluatorsItems } = useMissingEvaluatorsItems(eventId);
  const [isMissingEvaluatorsAlertDismissed, setMissingEvaluatorsAlertDismissed] =
    useState(false);

  // Recorte amplo de projetos do evento — popula o ComboBox de filtro, o
  // lookup de isPublished (gate de editar/remover por linha) e a contagem
  // informativa de vínculos de disciplina na stats bar (escopo desta
  // entrega não trata DisciplineAssignment como grid/tabela própria).
  const projectsQuery = useListEventProjects({
    eventId,
    limit: 100,
    sort: "recent",
  });
  const projects = useMemo(
    () => projectsQuery.data?.data ?? [],
    [projectsQuery.data],
  );

  const projectsById = useMemo(
    () => new Map(projects.map((p) => [p.id, p])),
    [projects],
  );
  const isProjectPublished = useCallback(
    (projectId: string) => projectsById.get(projectId)?.isPublished ?? false,
    [projectsById],
  );

  const projectOptions = useMemo(
    () => projects.map((p) => ({ label: p.name, value: p.id })),
    [projects],
  );

  const disciplineLinksCount = useMemo(
    () => projects.reduce((sum, p) => sum + (p.disciplineIds?.length ?? 0), 0),
    [projects],
  );

  const stats = useMemo(
    () => [
      {
        key: "form-links",
        icon: LuLink,
        value: total,
        label: "vínculos de formulário",
      },
      {
        key: "discipline-links",
        icon: LuLayers,
        value: disciplineLinksCount,
        label: "vínculos de disciplina",
      },
    ],
    [total, disciplineLinksCount],
  );

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useFormLinksSelection();

  const { handleRemove, handleRemoveMany, handleSetAccessModeMany, confirmationProps } =
    useFormAssignmentActions({ eventId });

  const { open: openEditAssignment } = useEditFormAssignment();

  const handleOpenForm = useCallback(
    (formId: string) => {
      if (!eventId) return;
      navigate(buildFormDetailPath(eventId, formId));
    },
    [navigate, eventId],
  );

  const handleEdit = useCallback(
    (item: SessionFormAssignmentItem) => {
      if (!eventId) return;
      openEditAssignment(
        toFormAssignment(item, eventId),
        item.projectId,
        isProjectPublished(item.projectId),
      );
    },
    [eventId, openEditAssignment, isProjectPublished],
  );

  const handleRemoveItem = useCallback(
    (item: SessionFormAssignmentItem) => {
      if (!eventId) return;
      handleRemove(
        toFormAssignment(item, eventId),
        item.projectId,
        isProjectPublished(item.projectId),
      );
    },
    [eventId, handleRemove, isProjectPublished],
  );

  const handleViewDetails = useCallback(
    (item: SessionFormAssignmentItem) => {
      if (!eventId) return;
      navigate(buildProjectFormLinkDetailPath(eventId, item.assignmentId));
    },
    [navigate, eventId],
  );

  const handleViewProject = useCallback(
    (item: SessionFormAssignmentItem) => {
      if (!eventId) return;
      navigate(buildProjectDetailPath(eventId, item.projectId));
    },
    [navigate, eventId],
  );

  const selectedItems = useMemo(
    () => items.filter((item) => selection.isSelected(item.assignmentId)),
    [items, selection],
  );

  const handleUnlinkSelected = useCallback(() => {
    void handleRemoveMany(
      selectedItems.map((item) => ({
        assignmentId: item.assignmentId,
        projectId: item.projectId,
        isPublished: isProjectPublished(item.projectId),
      })),
    )?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [handleRemoveMany, selectedItems, isProjectPublished, clearSelection]);

  // Vai pelos ids (não só a página carregada): o backend aplica a regra vínculo a vínculo.
  const handleSetAccessModeSelected = useCallback(
    (mode: "restricted" | "open") => {
      void handleSetAccessModeMany([...selection.selectedIds], mode)?.then((result) => {
        if (result) clearSelection();
      });
    },
    [handleSetAccessModeMany, selection.selectedIds, clearSelection],
  );

  // "Desvincular todos" atinge todos os vínculos que batem com o filtro
  // atual (search/projeto), não só a página carregada — busca todas as
  // páginas primeiro (GET, sem custo de mutação), depois 1 chamada só de
  // bulk-delete de verdade via handleRemoveMany.
  const handleUnlinkAll = useCallback(async () => {
    if (!eventId) return;
    const all: SessionFormAssignmentItem[] = [];
    let page = 1;
    while (true) {
      const result = await fetchPagination<SessionFormAssignmentItem>({
        endpoint: FORM_ASSIGNMENT_ENDPOINTS.LIST_BY_EVENT(eventId),
        query: {
          page,
          limit: 100,
          search: searchControls.debouncedSearch || undefined,
          projectId: projectFilterControls.selected || undefined,
        },
      });
      all.push(...result.data);
      if (!result.hasMore) break;
      page = result.nextPage ?? page + 1;
    }
    if (all.length === 0) return;
    void handleRemoveMany(
      all.map((item) => ({
        assignmentId: item.assignmentId,
        projectId: item.projectId,
        isPublished: isProjectPublished(item.projectId),
      })),
    )?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [
    eventId,
    searchControls.debouncedSearch,
    projectFilterControls.selected,
    handleRemoveMany,
    isProjectPublished,
    clearSelection,
  ]);

  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false);

  const columns = useMemo(
    () =>
      getFormLinksColumns({
        selectedIds: selection.selectedIds,
        onToggleSelect: selection.toggle,
        onTogglePageSelection: () => togglePageSelection(items),
        isPageFullySelected: isPageFullySelected(items),
        canManageResources,
        isProjectPublished,
        onViewDetails: handleViewDetails,
        onOpenForm: (item) => handleOpenForm(item.formId),
        onOpenBuilder: (item) => navigateToBuildFormRoot(item.formId),
        onRemove: handleRemoveItem,
      }),
    [
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      items,
      canManageResources,
      isProjectPublished,
      handleViewDetails,
      handleOpenForm,
      navigateToBuildFormRoot,
      handleRemoveItem,
    ],
  );

  // Os stats do topo dependem desta query: a página espera a primeira resposta para não montar vazia
  if (useInitialLoading(formLinksQuery)) return <EditEventPageSkeleton />;

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.page}>
          <ResourceStatsBar items={stats} />

          {missingEvaluatorsItems.length > 0 &&
            !isMissingEvaluatorsAlertDismissed && (
              <AlertMessage
                variant="warning"
                title="Vínculos com Acesso Restrito sem avaliadores designados"
                description={`${missingEvaluatorsItems.length} vínculo${
                  missingEvaluatorsItems.length === 1 ? "" : "s"
                } de formulário×projeto ${
                  missingEvaluatorsItems.length === 1 ? "está" : "estão"
                } sem nenhum avaliador designado — a avaliação fica vazia até alguém ser designado.`}
                dismissible
                onDismiss={() => setMissingEvaluatorsAlertDismissed(true)}
              />
            )}

          <FormLinksSection
            items={items}
            total={total}
            totalCount={total}
            isFilterActive={isFilterActive}
            isLoading={formLinksQuery.isLoading || formLinksQuery.isFetching}
            searchControls={searchControls}
            projectFilterSelected={projectFilterControls.selected}
            onProjectFilterChange={(selected) =>
              projectFilterControls.onChange(selected[0])
            }
            projectOptions={projectOptions}
            accessModeFilterControls={accessModeFilterControls}
            viewToggleControls={viewToggleControls}
            missingEvaluatorsFilterControls={missingEvaluatorsFilterControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            selectedIds={selection.selectedIds}
            onToggleSelect={selection.toggle}
            onClearSelection={clearSelection}
            onUnlinkSelected={
              selection.count > 0 ? handleUnlinkSelected : undefined
            }
            onSetAccessModeSelected={
              canManageResources && selection.count > 0 ? handleSetAccessModeSelected : undefined
            }
            onUnlinkAll={handleUnlinkAll}
            onAddLinks={() => setIsAddPanelOpen(true)}
            onOpenForm={handleOpenForm}
            onEdit={handleEdit}
            onRemove={handleRemoveItem}
            onViewDetails={handleViewDetails}
            onViewProject={handleViewProject}
            isProjectPublished={isProjectPublished}
            canManageResources={canManageResources}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <MissingEvaluatorsSectionCard
            items={missingEvaluatorsItems}
            eventId={eventId}
            onViewAll={() =>
              missingEvaluatorsFilterControls.onChange("missing-evaluators")
            }
          />
        </SectionSidebar>
      </SectionGridItem>

      <AddFormAssignmentsFloatingPanel
        isOpen={isAddPanelOpen}
        onClose={() => setIsAddPanelOpen(false)}
        eventId={eventId}
        projectOptions={projectOptions.filter(
          (p) => !isProjectPublished(p.value),
        )}
      />

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SectionGrid>
  );
};

export default EditProjectFormLinksPage;
