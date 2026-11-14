import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditProjectResourcePage.module.scss";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { isEventClosedStatus } from "@/features/events/helpers/eventStatusHandler";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { EditProjectItem } from "@/features/events/types/edit/project/edit-project.types";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventProjectControls } from "./hooks/useEventProjectControls";
import { useEventProjectSelection } from "./hooks/useEventProjectSelection";
import { useProjectStats } from "./hooks/useProjectStats";
import { useProjectAttentionItems } from "./hooks/useProjectAttentionItems";
import { useEventProjectActions } from "./hooks/useEventProjectActions";
import { useEventProjectsPublishability } from "@/features/projects/hooks/useEventProjectsPublishability";
import {
  usePublishSelection,
  type PublishSelectionEligibility,
} from "@/features/events/hooks/usePublishSelection";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListEventFormAssignments } from "@/features/form/services/form-assignment/useListEventFormAssignments.api";
import { useEditEventProjectDetail } from "@/features/events/contexts/edit/EditEventProjectDetailContext";
import ResourceAttentionSectionCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import PublicationChecklistSectionCard from "./components/PublicationChecklistSectionCard/PublicationChecklistSectionCard";
import FormLinkageSectionCard from "./components/FormLinkageSectionCard/FormLinkageSectionCard";
import RecentProjectActivitySectionCard from "./components/RecentProjectActivitySectionCard/RecentProjectActivitySectionCard";
import { getEventProjectColumns } from "./components/EventProjectTableColums";
import EventProjectResourceSection from "./components/EventProjectsSection";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import { computeProjectAttentionMessages } from "./helpers/computeProjectAttentionMessages.helper";
import { GRID_VIEW_MAX_PAGE_SIZE } from "@/features/events/constants/resourcePagination.constants";
import { getProjectSelectionLockReason } from "@/features/events/helpers/resourceLockReasons.helper";
import { buildProjectFormLinksPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

const EditProjectResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { canManageResources } = useEventManagementPermissions(currentEvent?.event);

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  // Card lateral "Atividade Recente" — recorte por scope "project" do feed
  // geral do evento (GET /events/:eventId/activities), não um endpoint dedicado.
  const projectActivitiesQuery = useGetEventActivities({
    eventId: eventId ?? "",
    scope: "project",
    limit: RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE,
    enabled: !!eventId,
  });
  const projectActivities = projectActivitiesQuery.data?.data ?? [];

  const handleOpenProject = useCallback(
    (project: EditProjectItem) => {
      if (!eventId) return;
      navigate(buildProjectDetailPath(eventId, project.id));
    },
    [navigate, eventId],
  );

  const {
    searchControls,
    publishFilterControls,
    scheduleFilterControls,
    disciplineFilterControls,
    disciplineOptions,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  } = useEventProjectControls(eventId);

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  // Volta pra primeira página sempre que busca/filtro/sort mudam (mesmo
  // padrão de EditDisciplineResourcePage/EditEventMembersPage) — sem isso o
  // usuário podia ficar preso numa página que não existe mais no resultado.
  useEffect(() => {
    setPaginationModel((prev) =>
      prev.page === 0 ? prev : { ...prev, page: 0 },
    );
  }, [
    searchControls.debouncedSearch,
    publishFilterControls.selected,
    scheduleFilterControls.selected,
    disciplineFilterControls.selected,
    sorterControls.selected,
    attentionFilterControls.selected,
  ]);

  // Grid usa cards maiores que a tabela — trava o pageSize num teto menor
  // ao trocar pra essa visualização (ver GRID_VIEW_MAX_PAGE_SIZE).
  const viewMode = viewToggleControls.selected ?? "list";
  useEffect(() => {
    if (viewMode === "grid" && paginationModel.pageSize > GRID_VIEW_MAX_PAGE_SIZE) {
      setPaginationModel((prev) => ({ ...prev, pageSize: GRID_VIEW_MAX_PAGE_SIZE, page: 0 }));
    }
  }, [viewMode, paginationModel.pageSize]);

  // "Em atenção" não é um filtro real no backend (sem endpoint de
  // issue/diagnóstico, ver computeProjectAttentionMessages.helper.ts) —
  // quando ativo, busca um recorte maior (mesmo teto de 100 já usado pra
  // stats/checklist) já filtrado por search/status/disciplina/sort, e
  // filtra + pagina client-side em cima dele. Pedido de endpoint real no
  // texto pro backend.
  const isAttentionFilterActive = attentionFilterControls.selected === "attention";

  const projectsQuery = useListEventProjects({
    eventId,
    page: isAttentionFilterActive ? 1 : paginationModel.page + 1,
    limit: isAttentionFilterActive ? 100 : paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    isPublished:
      publishFilterControls.selected === "all"
        ? undefined
        : publishFilterControls.selected === "published",
    scheduled:
      scheduleFilterControls.selected === "all"
        ? undefined
        : scheduleFilterControls.selected === "scheduled",
    disciplineId: disciplineFilterControls.selected,
    sort: sorterControls.selected,
  });
  // "Pode publicar?" por projeto (vínculo, formulários publicados, pesos, avaliadores) — a linha e a
  // publicação em lote usam o mesmo resultado. Antes só olhava `formCount` (nunca preenchido).
  const { isReady: isPublishabilityReady, getReadiness } = useEventProjectsPublishability(eventId);

  const fetchedItems = useMemo(
    () =>
      (projectsQuery.data?.data ?? []).map((project) => ({
        ...project,
        attentionMessages: computeProjectAttentionMessages(project),
        publishReadiness: getReadiness(project),
      })),
    [projectsQuery.data, getReadiness],
  );

  const attentionFilteredItems = useMemo(
    () => fetchedItems.filter((project) => project.attentionMessages.length > 0),
    [fetchedItems],
  );

  const items = useMemo(() => {
    if (!isAttentionFilterActive) return fetchedItems;
    const start = paginationModel.page * paginationModel.pageSize;
    return attentionFilteredItems.slice(start, start + paginationModel.pageSize);
  }, [isAttentionFilterActive, fetchedItems, attentionFilteredItems, paginationModel]);

  const total = isAttentionFilterActive
    ? attentionFilteredItems.length
    : projectsQuery.data?.total ?? 0;

  // Sem filtro de isPublished na API (só status/ProjectStatus) — stats/
  // checklist precisam de um recorte mais amplo que a página atual pra não
  // ficarem enganosos. Mesma estratégia de "limit alto" já usada em
  // Disciplinas na Fase A; se o evento tiver mais de 100 projetos, os
  // números viram aproximação (registrar como possível pedido futuro de
  // endpoint agregado, mesma classe de gap já documentada em Forms).
  const statsQuery = useListEventProjects({ eventId, limit: 100, sort: "recent" });
  const statsItems = useMemo(() => statsQuery.data?.data ?? [], [statsQuery.data]);

  // Recorte pro card "Vínculos de formulário" da sidebar — vínculos que JÁ
  // EXISTEM (não mais os "gaps" de useFormLinkageGaps), mesma fonte
  // event-wide que a página /vinculos usa, só que com limit baixo.
  const formLinksQuery = useListEventFormAssignments({ eventId, limit: 6 });
  const formLinks = useMemo(() => formLinksQuery.data?.data ?? [], [formLinksQuery.data]);
  const formLinksTotal = formLinksQuery.data?.total ?? 0;

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventProjectSelection();

  const {
    handleDuplicateProject,
    handlePublish,
    handleUnpublish,
    handleArchiveProject,
    handleDeleteProject,
    handleDeleteManyProjects,
    handleArchiveManyProjects,
    handlePublishManyProjects,
    confirmationProps,
    isMutating,
  } = useEventProjectActions({ eventId });

  // Só projetos aptos entram na seleção de publicação (o backend revalida cada um ao publicar).
  const getPublishEligibility = useCallback(
    (project: EditProjectItem): PublishSelectionEligibility => {
      if (project.isPublished) return { canPublish: false, reason: "Este projeto já está publicado." };
      if (!isPublishabilityReady) {
        return { canPublish: false, reason: "Verificando os requisitos de publicação…" };
      }
      return (
        project.publishReadiness ?? { canPublish: false, reason: "Não foi possível verificar os requisitos." }
      );
    },
    [isPublishabilityReady],
  );
  const publishSelection = usePublishSelection(items, getPublishEligibility);
  const isPublishMode = canManageResources && publishSelection.isActive;

  const handleEnterPublishMode = useCallback(() => {
    clearSelection();
    publishSelection.enter();
  }, [clearSelection, publishSelection]);

  const handlePublishSelected = useCallback(() => {
    void handlePublishManyProjects(publishSelection.selectedItems)?.then((result) => {
      // Tudo publicado → sai do modo; se algo falhou, fica no modo com os que falharam ainda
      // selecionados (os publicados deixam de ser aptos e saem sozinhos da seleção).
      if (result && result.failedCount === 0) publishSelection.exit();
    });
  }, [handlePublishManyProjects, publishSelection]);

  const getPublishSelectionDisabledReason = useCallback(
    (project: EditProjectItem) => {
      const eligibility = getPublishEligibility(project);
      return eligibility.canPublish ? undefined : (eligibility.reason ?? "Este projeto não pode ser publicado.");
    },
    [getPublishEligibility],
  );

  const { open: openProjectDetail } = useEditEventProjectDetail();

  const handleEditProject = useCallback(
    (project: EditProjectItem) => openProjectDetail(project),
    [openProjectDetail],
  );

  const handleTogglePublishProject = useCallback(
    (project: EditProjectItem) =>
      project.isPublished ? handleUnpublish(project) : handlePublish(project),
    [handlePublish, handleUnpublish],
  );

  // Fora do modo de publicação a seleção é de arquivar/excluir. Projeto publicado não pode nem um nem
  // outro (ver resourceLockReasons.helper.ts): fica não selecionável, com o motivo no checkbox.
  const getSelectionLockReason = useCallback(
    (project: EditProjectItem) => getProjectSelectionLockReason(project),
    [],
  );
  const selectableProjects = useMemo(
    () => items.filter((p) => !getSelectionLockReason(p)),
    [items, getSelectionLockReason],
  );

  const selectedProjects = useMemo(
    () => selectableProjects.filter((p) => selection.isSelected(p.id)),
    [selectableProjects, selection],
  );

  const handleDeleteSelected = useCallback(() => {
    void handleDeleteManyProjects(selectedProjects)?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [handleDeleteManyProjects, selectedProjects, clearSelection]);

  const handleArchiveSelected = useCallback(() => {
    void handleArchiveManyProjects(selectedProjects)?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [handleArchiveManyProjects, selectedProjects, clearSelection]);

  const projectActionHandlers = useMemo(
    () => ({
      onOpenProject: handleOpenProject,
      onEditProject: handleEditProject,
      onDuplicateProject: handleDuplicateProject,
      onTogglePublishProject: handleTogglePublishProject,
      onArchiveProject: handleArchiveProject,
      onDeleteProject: handleDeleteProject,
    }),
    [
      handleOpenProject,
      handleEditProject,
      handleDuplicateProject,
      handleTogglePublishProject,
      handleArchiveProject,
      handleDeleteProject,
    ],
  );

  const columns = useMemo(
    () =>
      getEventProjectColumns({
        ...projectActionHandlers,
        // No modo "publicar vários" a coluna de seleção usa a seleção DEDICADA (só itens aptos);
        // fora dele, a seleção padrão de arquivar/excluir.
        ...(isPublishMode
          ? {
              selectedIds: publishSelection.selectedIds,
              onToggleSelect: publishSelection.toggle,
              onTogglePageSelection: publishSelection.togglePage,
              isPageFullySelected: publishSelection.isPageFullySelected,
              isPageSelectionDisabled: publishSelection.selectableCount === 0,
              getSelectionDisabledReason: getPublishSelectionDisabledReason,
            }
          : {
              selectedIds: selection.selectedIds,
              onToggleSelect: selection.toggle,
              onTogglePageSelection: () => togglePageSelection(selectableProjects),
              isPageFullySelected: isPageFullySelected(selectableProjects),
              isPageSelectionDisabled: selectableProjects.length === 0,
              getSelectionDisabledReason: getSelectionLockReason,
            }),
        canManageResources,
        eventStatus: currentEvent?.event?.status ?? null,
      }),
    [
      projectActionHandlers,
      isPublishMode,
      publishSelection.selectedIds,
      publishSelection.toggle,
      publishSelection.togglePage,
      publishSelection.isPageFullySelected,
      publishSelection.selectableCount,
      getPublishSelectionDisabledReason,
      selection.selectedIds,
      selection.toggle,
      togglePageSelection,
      isPageFullySelected,
      selectableProjects,
      getSelectionLockReason,
      canManageResources,
      currentEvent?.event?.status,
    ],
  );

  const { items: attentionItems } = useProjectAttentionItems(eventId);
  const stats = useProjectStats(statsItems, attentionItems, isEventClosedStatus(currentEvent?.event?.status));

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <EventProjectResourceSection
            items={items}
            total={total}
            totalCount={total}
            isFilterActive={isFilterActive}
            isLoading={projectsQuery.isLoading || projectsQuery.isFetching}
            searchControls={searchControls}
            publishFilterControls={publishFilterControls}
            scheduleFilterControls={scheduleFilterControls}
            disciplineFilterControls={disciplineFilterControls}
            disciplineOptions={disciplineOptions}
            sorterControls={sorterControls}
            viewToggleControls={viewToggleControls}
            attentionFilterControls={attentionFilterControls}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            selectedCount={selection.count}
            selectedIds={isPublishMode ? publishSelection.selectedIds : selection.selectedIds}
            onToggleSelect={isPublishMode ? publishSelection.toggle : selection.toggle}
            onClearSelection={clearSelection}
            onArchiveSelected={selection.count > 0 ? handleArchiveSelected : undefined}
            onDeleteSelected={selection.count > 0 ? handleDeleteSelected : undefined}
            publishMode={
              canManageResources
                ? {
                    isActive: isPublishMode,
                    selectedCount: publishSelection.selectedItems.length,
                    selectableCount: publishSelection.selectableCount,
                    isPublishing: isMutating,
                    onEnter: handleEnterPublishMode,
                    onConfirm: handlePublishSelected,
                    onCancel: publishSelection.exit,
                  }
                : undefined
            }
            getSelectionDisabledReason={isPublishMode ? getPublishSelectionDisabledReason : getSelectionLockReason}
            onOpenItem={handleOpenProject}
            canManageResources={canManageResources}
            {...projectActionHandlers}
          />
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionSectionCard
            items={attentionItems}
            eventId={eventId}
            onViewAll={() => attentionFilterControls.onChange("attention")}
          />
          <PublicationChecklistSectionCard
            projects={statsItems}
            isEventPublished={!!currentEvent?.event?.isPublished}
            eventStatus={currentEvent?.event?.status}
          />
          <FormLinkageSectionCard
            items={formLinks}
            totalCount={formLinksTotal}
            eventId={eventId}
            onViewAll={() => eventId && navigate(buildProjectFormLinksPath(eventId))}
          />
          <RecentProjectActivitySectionCard
            activities={projectActivities}
            eventId={eventId}
          />
        </SectionSidebar>
      </SectionGridItem>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SectionGrid>
  );
};

export default EditProjectResourcePage;
