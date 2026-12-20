import React, { useCallback, useEffect, useMemo, useState } from "react";
import EditEventPageSkeleton from "@/features/events/subfeatures/edit/components/EditEventPageSkeleton";
import { useNavigate } from "react-router-dom";
import { GridPaginationModel } from "@mui/x-data-grid";
import styles from "./EditFormResourcePage.module.scss";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import { buildFormBinPath, buildFormDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import SectionGrid from "@/shared/components/composition/grid/SectionGrid";
import SectionGridItem from "@/shared/components/composition/grid/SectionGridItem";
import SectionSidebar from "@/shared/components/composition/section/SectionSidebar";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ResourceStatsBar from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceStatsBar";
import { useEventFormControls } from "./hooks/useEventFormControls";
import { useEventFormSelection } from "./hooks/useEventFormSelection";
import { useFormStats } from "./hooks/useFormStats";
import { useFormStatusCounts } from "./hooks/useFormStatusCounts";
import { useFormAttentionItems } from "./hooks/useFormAttentionItems";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useEventFormActions } from "./hooks/useEventFormActions";
import {
  useEligibleSelection,
  type SelectionEligibility,
} from "@/shared/hooks/ui/selection/useEligibleSelection";
import { computeFormPublishReadiness } from "@/features/form/helpers/computeFormPublishReadiness.helper";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { useEditEventFormDetail } from "@/features/events/subfeatures/edit/contexts/EditEventFormDetailContext";
import ResourceAttentionSectionCard from "@/features/events/subfeatures/edit/components/EditEventResourcesStructure/components/ResourceAttentionSectionCard";
import FormStatusSectionCard from "./components/FormStatusSectionCard/FormStatusSectionCard";
import RecentFormActivitySectionCard from "./components/RecentFormActivitySectionCard/RecentFormActivitySectionCard";
import SuggestedFormTemplatesRow from "./components/SuggestedFormTemplatesRow/SuggestedFormTemplatesRow";
import { getEventFormColumns } from "./components/EventFormTableColumns/EventFormTableColumns";
import EventFormsSection from "./components/EventFormsSection/EventFormsSection";
import { useGetEventActivities } from "@/features/activities/services/useGetEventActivities.api";
import { RESOURCE_PAGE_ACTIVITY_MAX_VISIBLE } from "@/features/events/constants/resourceActivityVisibility.constants";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { computeFormAttentionMessages } from "./helpers/computeFormAttentionMessages.helper";
import { GRID_PAGE_SIZE } from "@shared/constants/layout/grid.constants";
import { getFormSelectionLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

const EditFormResourcePage: React.FC = () => {
  const { isLaptopDown } = useResponsive();
  const navigate = useNavigate();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  // Tudo nesta página mexe em formulários: vale a permissão de formulários (recursos + cargo de Gerente ou acima)
  const { canManageForms: canManageResources } = useEventManagementPermissions(
    currentEvent?.event,
  );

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

  const handleOpenFormBuilder = useCallback(
    (form: EditFormItem) => navigate(CompleteBuildFormPaths.ROOT.replace(":id", form.id)),
    [navigate],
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

  // No grid o pageSize é sempre GRID_PAGE_SIZE, pra fechar as linhas.
  const viewMode = viewToggleControls.selected ?? "list";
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

  // "Em atenção" é filtro do backend (needsAttention) — pagina no servidor como os demais
  const formsQuery = useListEventForms({
    eventId,
    page: paginationModel.page + 1,
    limit: paginationModel.pageSize,
    search: searchControls.debouncedSearch,
    status: statusFilterControls.selected,
    sort: sorterControls.selected,
    needsAttention: attentionFilterControls.selected === "attention",
  });
  const items = useMemo(
    () =>
      (formsQuery.data?.data ?? []).map((form) => ({
        ...form,
        attentionMessages: computeFormAttentionMessages(form),
      })),
    [formsQuery.data],
  );

  const total = formsQuery.data?.total ?? 0;

  const {
    selection,
    clearSelection,
    togglePageSelection,
    isPageFullySelected,
  } = useEventFormSelection();

  const {
    handleDuplicateForm,
    handleCreateFromTemplate,
    handlePublishForm,
    handleArchiveForm,
    handleRestoreForm,
    handleRestoreManyForms,
    handleDeleteForm,
    handleDeleteManyForms,
    handleArchiveManyForms,
    handlePublishManyForms,
    confirmationProps,
    isMutating,
  } = useEventFormActions({ eventId });

  // Só formulários aptos (rascunho com ao menos 1 seção) entram na seleção de publicação — mesma
  // regra de publishFormService; o backend revalida cada um ao publicar.
  const getPublishEligibility = useCallback((form: EditFormItem): SelectionEligibility => {
    const readiness = computeFormPublishReadiness(form);
    return { eligible: readiness.canPublish, reason: readiness.reason };
  }, []);
  const publishSelection = useEligibleSelection<EditFormItem>(items, getPublishEligibility);
  const isPublishMode = canManageResources && publishSelection.isActive;

  // Desarquivar vários: só arquivados entram (mesma regra de restoreFormService; o backend revalida)
  const getRestoreEligibility = useCallback(
    (form: EditFormItem): SelectionEligibility =>
      form.status === "archived"
        ? { eligible: true }
        : { eligible: false, reason: "Só formulários arquivados podem ser desarquivados." },
    [],
  );
  const restoreSelection = useEligibleSelection<EditFormItem>(items, getRestoreEligibility);
  const isRestoreMode = canManageResources && restoreSelection.isActive;
  // Qual modo de seleção dedicado está ligado (no máximo um por vez)
  const activeMode = isPublishMode ? publishSelection : isRestoreMode ? restoreSelection : null;

  const handleEnterPublishMode = useCallback(() => {
    clearSelection();
    restoreSelection.exit();
    publishSelection.enter();
  }, [clearSelection, publishSelection, restoreSelection]);

  const handleEnterRestoreMode = useCallback(() => {
    clearSelection();
    publishSelection.exit();
    restoreSelection.enter();
  }, [clearSelection, publishSelection, restoreSelection]);

  const handleRestoreSelected = useCallback(() => {
    void handleRestoreManyForms(restoreSelection.selectedItems)?.then((result) => {
      // Mesmo comportamento do publicar vários: os desarquivados saem sozinhos da seleção
      if (result && result.failedCount === 0) restoreSelection.exit();
    });
  }, [handleRestoreManyForms, restoreSelection]);

  const handlePublishSelected = useCallback(() => {
    void handlePublishManyForms(publishSelection.selectedItems)?.then((result) => {
      // Tudo publicado → sai do modo; se algo falhou, fica no modo com os que falharam ainda
      // selecionados (os publicados deixam de ser aptos e saem sozinhos da seleção).
      if (result && result.failedCount === 0) publishSelection.exit();
    });
  }, [handlePublishManyForms, publishSelection]);

  // Dica do checkbox desabilitado no modo de seleção dedicado que estiver ligado
  const getModeSelectionDisabledReason = useCallback(
    (form: EditFormItem) => {
      if (!activeMode) return undefined;
      const eligibility = activeMode.getEligibility(form);
      return eligibility.eligible ? undefined : (eligibility.reason ?? "Este formulário não pode ser selecionado.");
    },
    [activeMode],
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
      onOpenFormBuilder: handleOpenFormBuilder,
      onEditForm: handleEditForm,
      onDuplicateForm: handleDuplicateForm,
      onPublishForm: handlePublishForm,
      onArchiveForm: handleArchiveForm,
      onRestoreForm: handleRestoreForm,
      onDeleteForm: handleDeleteForm,
    }),
    [
      handleOpenForm,
      handleOpenFormBuilder,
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
        // Nos modos "publicar vários"/"desarquivar vários" a coluna de seleção usa a seleção DEDICADA
        // (só itens aptos); fora deles, a seleção padrão de arquivar/excluir.
        ...(activeMode
          ? {
              selectedIds: activeMode.selectedIds,
              onToggleSelect: activeMode.toggle,
              onTogglePageSelection: activeMode.togglePage,
              isPageFullySelected: activeMode.isPageFullySelected,
              isPageSelectionDisabled: activeMode.selectableCount === 0,
              getSelectionDisabledReason: getModeSelectionDisabledReason,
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
      activeMode,
      getModeSelectionDisabledReason,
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

  const { counts, isLoading: isCountsLoading } = useFormStatusCounts(eventId);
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

  const handleSelectSuggestedTemplate = (template: EditFormTemplateItem) => {
    void handleCreateFromTemplate(template).then((created) => {
      if (created) navigate(CompleteBuildFormPaths.ROOT.replace(":id", created.id));
    });
  };

  const handleViewTemplateLibrary = useCallback(() => {
    navigate(`${CompleteDesktopPaths.LIBRARY_TEMPLATES}/formularios`);
  }, [navigate]);

  // Os stats do topo dependem das contagens por status: a página espera a primeira resposta
  if (isCountsLoading) return <EditEventPageSkeleton />;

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
              selectedIds={activeMode ? activeMode.selectedIds : selection.selectedIds}
              onToggleSelect={activeMode ? activeMode.toggle : selection.toggle}
              publishMode={
                canManageResources
                  ? {
                      isActive: isPublishMode,
                      selectedCount: publishSelection.selectedItems.length,
                      selectableCount: publishSelection.selectableCount,
                      isRunning: isMutating,
                      onEnter: handleEnterPublishMode,
                      onConfirm: handlePublishSelected,
                      onCancel: publishSelection.exit,
                    }
                  : undefined
              }
              binPath={canManageResources && eventId ? buildFormBinPath(eventId) : undefined}
              restoreMode={
                // Só aparece com arquivados no evento (ou com o modo já ligado)
                canManageResources && (counts.archived > 0 || isRestoreMode)
                  ? {
                      isActive: isRestoreMode,
                      selectedCount: restoreSelection.selectedItems.length,
                      selectableCount: restoreSelection.selectableCount,
                      isRunning: isMutating,
                      onEnter: handleEnterRestoreMode,
                      onConfirm: handleRestoreSelected,
                      onCancel: restoreSelection.exit,
                    }
                  : undefined
              }
              getSelectionDisabledReason={activeMode ? getModeSelectionDisabledReason : getSelectionLockReason}
              canManageResources={canManageResources}
              {...formActionHandlers}
            />

            <EventPermissionGate require="canManageForms">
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
