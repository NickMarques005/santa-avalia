import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditFormResourcePage.module.scss";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import EventPermissionGate from "@/features/events/components/EventPermissionGate";
import { buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventFormControls } from "./hooks/useEventFormControls";
import { useEventFormSelection } from "./hooks/useEventFormSelection";
import { useFormStats } from "./hooks/useFormStats";
import { useFormStatusCounts } from "./hooks/useFormStatusCounts";
import { useFormAttentionItems } from "./hooks/useFormAttentionItems";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useEventFormActions } from "./hooks/useEventFormActions";
import {
  usePublishSelection,
  type PublishSelectionEligibility,
} from "@/features/events/hooks/usePublishSelection";
import { computeFormPublishReadiness } from "@/features/form/helpers/computeFormPublishReadiness.helper";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useCreateEventFormFromTemplate } from "@/features/form/services/useCreateEventFormFromTemplate.api";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useEditEventFormDetail } from "@/features/events/contexts/edit/EditEventFormDetailContext";
import ResourceAttentionSectionCard from "@/features/events/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import FormStatusSectionCard from "./components/FormStatusSectionCard/FormStatusSectionCard";
import RecentFormActivitySectionCard from "./components/RecentFormActivitySectionCard/RecentFormActivitySectionCard";
import SuggestedFormTemplatesRow from "./components/SuggestedFormTemplatesRow/SuggestedFormTemplatesRow";
import { getEventFormColumns } from "./components/EventFormTableColumns/EventFormTableColumns";
import EventFormsSection from "./components/EventFormsSection/EventFormsSection";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { computeFormAttentionMessages } from "./helpers/computeFormAttentionMessages.helper";
import { GRID_VIEW_MAX_PAGE_SIZE } from "@/features/events/constants/resourcePagination.constants";
import { getFormSelectionLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

const EditFormResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const { canManageResources } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const { success, error } = useRequestToast();

  const outerColumns = isLaptopDown ? "1fr" : "1fr 380px";

  // Card lateral "Atividade Recente" — recorte por scope "form" do feed geral
  // do evento (GET /events/:eventId/activities), não um endpoint dedicado.
  const formActivitiesQuery = useGetEventActivities({
    eventId: eventId ?? "",
    scope: "form",
    limit: RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE,
    enabled: !!eventId,
  });
  const formActivities = formActivitiesQuery.data?.data ?? [];

  const handleOpenForm = useCallback(
    (form: EditFormItem) => {
      if (!eventId) return;
      navigate(buildFormDetailPath(eventId, form.id));
    },
    [navigate, eventId],
  );

  const {
    searchControls,
    statusFilterControls,
    projectFilterControls,
    projectOptions,
    sorterControls,
    viewToggleControls,
    attentionFilterControls,
    isFilterActive,
  } = useEventFormControls();

  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });

  // Volta pra primeira página sempre que busca/filtro/sort mudam — sem
  // isso o usuário podia ficar preso numa página que não existe mais no
  // resultado.
  useEffect(() => {
    setPaginationModel((prev) =>
      prev.page === 0 ? prev : { ...prev, page: 0 },
    );
  }, [
    searchControls.debouncedSearch,
    statusFilterControls.selected,
    projectFilterControls.selected,
    sorterControls.selected,
    attentionFilterControls.selected,
  ]);

  // Grid usa cards maiores que a tabela — trava o pageSize num teto menor
  // ao trocar pra essa visualização (ver GRID_VIEW_MAX_PAGE_SIZE).
  const viewMode = viewToggleControls.selected ?? "list";
  useEffect(() => {
    if (
      viewMode === "grid" &&
      paginationModel.pageSize > GRID_VIEW_MAX_PAGE_SIZE
    ) {
      setPaginationModel((prev) => ({
        ...prev,
        pageSize: GRID_VIEW_MAX_PAGE_SIZE,
        page: 0,
      }));
    }
  }, [viewMode, paginationModel.pageSize]);

  // "Em atenção" não é um filtro real no backend (sem endpoint de
  // issue/diagnóstico, ver computeFormAttentionMessages.helper.ts) —
  // quando ativo, busca um recorte maior já filtrado por
  // search/status/sort, e filtra + pagina client-side em cima dele.
  const isAttentionFilterActive =
    attentionFilterControls.selected === "attention";

  const formsQuery = useListEventForms({
    eventId,
    page: isAttentionFilterActive ? 1 : paginationModel.page + 1,
    limit: isAttentionFilterActive ? 100 : paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    status: statusFilterControls.selected,
    sort: sorterControls.selected,
  });
  const fetchedItems = useMemo(
    () =>
      (formsQuery.data?.data ?? []).map((form) => ({
        ...form,
        attentionMessages: computeFormAttentionMessages(form),
      })),
    [formsQuery.data],
  );

  const attentionFilteredItems = useMemo(
    () => fetchedItems.filter((form) => form.attentionMessages.length > 0),
    [fetchedItems],
  );

  const items = useMemo(() => {
    if (!isAttentionFilterActive) return fetchedItems;
    const start = paginationModel.page * paginationModel.pageSize;
    return attentionFilteredItems.slice(
      start,
      start + paginationModel.pageSize,
    );
  }, [
    isAttentionFilterActive,
    fetchedItems,
    attentionFilteredItems,
    paginationModel,
  ]);

  const total = isAttentionFilterActive
    ? attentionFilteredItems.length
    : (formsQuery.data?.total ?? 0);

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventFormSelection();

  const {
    handleDuplicateForm,
    handlePublishForm,
    handleArchiveForm,
    handleRestoreForm,
    handleDeleteForm,
    handleDeleteManyForms,
    handleArchiveManyForms,
    handlePublishManyForms,
    confirmationProps,
    isMutating,
  } = useEventFormActions({ eventId });

  // Só formulários aptos (rascunho com ao menos 1 seção) entram na seleção de publicação — mesma
  // regra de publishFormService; o backend revalida cada um ao publicar.
  const getPublishEligibility = useCallback(
    (form: EditFormItem): PublishSelectionEligibility => computeFormPublishReadiness(form),
    [],
  );
  const publishSelection = usePublishSelection(items, getPublishEligibility);
  const isPublishMode = canManageResources && publishSelection.isActive;

  const handleEnterPublishMode = useCallback(() => {
    clearSelection();
    publishSelection.enter();
  }, [clearSelection, publishSelection]);

  const handlePublishSelected = useCallback(() => {
    void handlePublishManyForms(publishSelection.selectedItems)?.then((result) => {
      // Tudo publicado → sai do modo; se algo falhou, fica no modo com os que falharam ainda
      // selecionados (os publicados deixam de ser aptos e saem sozinhos da seleção).
      if (result && result.failedCount === 0) publishSelection.exit();
    });
  }, [handlePublishManyForms, publishSelection]);

  const getPublishSelectionDisabledReason = useCallback(
    (form: EditFormItem) => {
      const eligibility = getPublishEligibility(form);
      return eligibility.canPublish ? undefined : (eligibility.reason ?? "Este formulário não pode ser publicado.");
    },
    [getPublishEligibility],
  );

  const { open: openFormDetail } = useEditEventFormDetail();

  const handleEditForm = useCallback(
    (form: EditFormItem) => openFormDetail(form),
    [openFormDetail],
  );

  // Fora do modo de publicação a seleção é de arquivar/excluir. Formulário ligado a projeto publicado não
  // pode nem um nem outro (ver resourceLockReasons.helper.ts): fica não selecionável, com o motivo no checkbox.
  const getSelectionLockReason = useCallback(
    (form: EditFormItem) => getFormSelectionLockReason(form),
    [],
  );
  const selectableForms = useMemo(
    () => items.filter((f) => !getSelectionLockReason(f)),
    [items, getSelectionLockReason],
  );

  const selectedForms = useMemo(
    () => selectableForms.filter((f) => selection.selectedIds.has(f.id)),
    [selectableForms, selection.selectedIds],
  );

  const handleDeleteSelected = useCallback(() => {
    void handleDeleteManyForms(selectedForms)?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [handleDeleteManyForms, selectedForms, clearSelection]);

  const handleArchiveSelected = useCallback(() => {
    void handleArchiveManyForms(selectedForms)?.then((succeededIds) => {
      if (succeededIds) clearSelection();
    });
  }, [handleArchiveManyForms, selectedForms, clearSelection]);

  const formActionHandlers = useMemo(
    () => ({
      onOpenForm: handleOpenForm,
      onEditForm: handleEditForm,
      onDuplicateForm: handleDuplicateForm,
      onPublishForm: handlePublishForm,
      onArchiveForm: handleArchiveForm,
      onRestoreForm: handleRestoreForm,
      onDeleteForm: handleDeleteForm,
    }),
    [
      handleOpenForm,
      handleEditForm,
      handleDuplicateForm,
      handlePublishForm,
      handleArchiveForm,
      handleRestoreForm,
      handleDeleteForm,
    ],
  );

  const columns = useMemo(
    () =>
      getEventFormColumns({
        ...formActionHandlers,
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
              onTogglePageSelection: () => togglePageSelection(selectableForms),
              isPageFullySelected: isPageFullySelected(selectableForms),
              isPageSelectionDisabled: selectableForms.length === 0,
              getSelectionDisabledReason: getSelectionLockReason,
            }),
        canManageResources,
        eventId,
      }),
    [
      formActionHandlers,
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
      selectableForms,
      getSelectionLockReason,
      canManageResources,
      eventId,
    ],
  );

  const { counts } = useFormStatusCounts(eventId);
  const stats = useFormStats(counts);
  const { items: attentionItems } = useFormAttentionItems(eventId);

  const templatesQuery = useTemplateFormService().useList({ limit: 8 });
  const suggestedTemplates: EditFormTemplateItem[] = useMemo(
    () =>
      (templatesQuery.data?.data ?? []).map(
        mapFormTemplateToEditFormTemplateItem,
      ),
    [templatesQuery.data],
  );
  const createFromTemplateMutation = useCreateEventFormFromTemplate();

  const handleSelectSuggestedTemplate = useCallback(
    async (template: EditFormTemplateItem) => {
      if (!eventId) return;
      try {
        const res = await createFromTemplateMutation.mutateAsync({
          eventId,
          payload: { templateId: template.id },
        });
        if (!res.data)
          throw new Error(
            res.error || res.message || "Falha ao criar formulário",
          );
        success(
          `O formulário foi criado a partir do template "${template.title}"`,
          "Formulário criado com sucesso",
        );
        navigate(CompleteBuildFormPaths.ROOT.replace(":id", res.data.id));
      } catch (e) {
        error(
          e instanceof Error && e.message
            ? e.message
            : "Não foi possível criar o formulário a partir do template.",
        );
      }
    },
    [eventId, createFromTemplateMutation, success, error, navigate],
  );

  const handleViewTemplateLibrary = useCallback(() => {
    navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`);
  }, [navigate]);

  return (
    <SectionGrid columns={outerColumns} gap="md">
      <SectionGridItem>
        <div className={styles.mainColumn}>
          <ResourceStatsBar items={stats} />

          <div className={styles.content}>
            <EventFormsSection
              items={items}
              total={total}
              totalCount={total}
              isFilterActive={isFilterActive}
              isLoading={formsQuery.isLoading || formsQuery.isFetching}
              searchControls={searchControls}
              statusFilterControls={statusFilterControls}
              projectFilterControls={projectFilterControls}
              projectOptions={projectOptions}
              sorterControls={sorterControls}
              viewToggleControls={viewToggleControls}
              attentionFilterControls={attentionFilterControls}
              columns={columns}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              selectedCount={selection.count}
              onClearSelection={clearSelection}
              onArchiveSelected={
                selection.count > 0 ? handleArchiveSelected : undefined
              }
              onDeleteSelected={
                selection.count > 0 ? handleDeleteSelected : undefined
              }
              onOpenItem={handleOpenForm}
              selectedIds={isPublishMode ? publishSelection.selectedIds : selection.selectedIds}
              onToggleSelect={isPublishMode ? publishSelection.toggle : selection.toggle}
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
              canManageResources={canManageResources}
              {...formActionHandlers}
            />

            <EventPermissionGate require="canManageResources">
              <SuggestedFormTemplatesRow
                templates={suggestedTemplates}
                onSelectTemplate={handleSelectSuggestedTemplate}
                onViewLibrary={handleViewTemplateLibrary}
              />
            </EventPermissionGate>
          </div>
        </div>
      </SectionGridItem>

      <SectionGridItem>
        <SectionSidebar gap="md" stickyTop="1rem">
          <ResourceAttentionSectionCard
            items={attentionItems}
            eventId={eventId}
            onViewAll={() => attentionFilterControls.onChange("attention")}
          />
          <RecentFormActivitySectionCard
            activities={formActivities}
            eventId={eventId}
          />
          <FormStatusSectionCard counts={counts} />
        </SectionSidebar>
      </SectionGridItem>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </SectionGrid>
  );
};

export default EditFormResourcePage;
