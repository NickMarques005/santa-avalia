import React, { useCallback, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { useEligibleSelection, type SelectionEligibility } from "@/shared/hooks/ui/selection/useEligibleSelection";
import { isProjectFormItem, type FormOverviewItem } from "@/shared/types/form/form.item.types";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FORMS_BIN_SLUG, FORMS_DEFAULT_TAB, FORMS_TAB_EMPTY_DESCRIPTION, FORMS_TAB_SLUG } from "@/features/form/constants/formOverview.constants";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditMyFormSidebarPanel from "@/features/desktop/components/EditMyFormSidebarPanel";
import styles from "./OverviewFormsPage.module.scss";
import { useOverviewFormBehavior } from "./hooks/useOverviewFormBehavior";
import { useOverviewFormControls } from "./hooks/useOverviewFormControls";
import { useOverviewFormActions } from "./hooks/useOverviewFormActions";
import { useGetRecentForms } from "@/features/form/services/useGetRecentForms.api";
import { useGetFormsOverview } from "@/features/form/services/useGetFormsOverview.api";
import { useCreateFormPanel } from "@/app/contexts/global/app/form/CreateFormPanelContext";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import { useInitialLoading } from "@/shared/hooks/loading/useInitialLoading";
import FormsHeader from "./components/FormsHeader/FormsHeader";
import FormsKpiCards from "./components/FormsKpiCards";
import RecentFormsSlider from "./components/RecentFormsSlider";
import OverviewFormControls from "./components/OverviewFormControls";
import FormsOverviewRenderer from "./components/FormsOverviewRenderer";

const OverviewFormsPage: React.FC = () => {
  const {
    sorterControls,
    viewToggleControls,
    tab,
    navigateToTab,
    status,
    setStatus,
    editingNow,
    setEditingNow,
    sortOrder,
    scope,
  } = useOverviewFormControls();

  const {
    items,
    counts,
    statusCounts,
    isFetching,
    search,
    onSearchChange,
    removeItem,
    archiveItem,
    restoreItem,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOverviewFormBehavior({ scope, sort: sortOrder, status, editingNow });

  const {
    openItem,
    selectAction,
    getActionsFor,
    editTarget,
    isEditPanelOpen,
    closeEditPanel,
    confirmationProps,
    isOwnedByCurrentUser,
    restoreManyItems,
    isRestoringMany,
  } = useOverviewFormActions({
    onRemoveItem: removeItem,
    onArchiveItem: archiveItem,
    onRestoreItem: restoreItem,
  });

  // Desarquivar vários: só forms individuais seus e arquivados (form de evento desarquiva pela página do evento)
  const getRestoreEligibility = useCallback(
    (item: FormOverviewItem): SelectionEligibility => {
      if (item.status !== "archived") return { eligible: false, reason: "Só formulários arquivados podem ser desarquivados." };
      if (isProjectFormItem(item)) return { eligible: false, reason: "Formulário de evento: desarquive pela página do evento." };
      if (!isOwnedByCurrentUser(item)) return { eligible: false, reason: "Só quem criou o formulário pode desarquivá-lo." };
      return { eligible: true };
    },
    [isOwnedByCurrentUser],
  );
  const restoreSelection = useEligibleSelection<FormOverviewItem>(items, getRestoreEligibility);

  const handleRestoreSelected = useCallback(() => {
    void restoreManyItems(restoreSelection.selectedItems)?.then((result) => {
      // Os desarquivados saem sozinhos da seleção; sai do modo quando nada falhou
      if (result && result.failedCount === 0) restoreSelection.exit();
    });
  }, [restoreManyItems, restoreSelection]);

  const restoreGridSelection = useMemo(
    () =>
      restoreSelection.isActive
        ? {
            selectedIds: restoreSelection.selectedIds,
            onToggle: restoreSelection.toggle,
            onTogglePage: restoreSelection.togglePage,
            isPageFullySelected: restoreSelection.isPageFullySelected,
            isPageSelectionDisabled: restoreSelection.selectableCount === 0,
            getDisabledReason: (item: FormOverviewItem) => {
              const eligibility = restoreSelection.getEligibility(item);
              return eligibility.eligible ? undefined : eligibility.reason;
            },
          }
        : undefined,
    [restoreSelection],
  );

  // O botão só aparece na aba com arquivados (ou com o modo já ligado)
  const showRestoreMode = tab !== "public" && ((statusCounts?.archived ?? 0) > 0 || restoreSelection.isActive);

  const { open: openCreateFormPanel } = useCreateFormPanel();

  const recentFormsQuery = useGetRecentForms({ limit: 8 });
  const recentItems = recentFormsQuery.data ?? [];
  // "Editados recentemente" é uma seção opcional: some da página inteira
  // (sem título, sem empty state) quando não há nenhum form editado nas
  // últimas 48h em todo o app — não é "meus formulários", então uma lista
  // vazia é um estado normal, não um erro (RDN-3O).
  const showRecentSection = !recentFormsQuery.isLoading && recentItems.length > 0;

  // Painel do topo (KPIs + barra de status) — forms do usuário autenticado (single
  // próprios + event dos eventos em que participa), independente da aba
  // selecionada. GET /forms/overview.
  const { overview, isLoading: isOverviewLoading } = useGetFormsOverview();

  const isInitialLoading = useInitialLoading({ isLoading: isOverviewLoading }, recentFormsQuery);

  const isFilterActive = status !== "all" || editingNow || search.trim().length > 0;

  // URL de aba inexistente (ou /formularios sem aba) cai na aba padrão.
  if (!tab) {
    return <Navigate to={`${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_TAB_SLUG[FORMS_DEFAULT_TAB]}`} replace />;
  }

  if (isInitialLoading) {
    return (
      <ScreenFrame header={<FormsHeader />}>
        <PageSkeleton sections={[150, 140, 48]} content="grid" />
      </ScreenFrame>
    );
  }

  return (
    <ScreenFrame header={<FormsHeader />}>
      <div className={styles.topSection}>
        <FormsKpiCards overview={overview} isLoading={isOverviewLoading} />
      </div>

      {showRecentSection && (
        <ContentSection title="Editados recentemente" className={styles.customSection}>
          <RecentFormsSlider
            items={recentItems}
            onOpen={(item) => openItem({ id: item.formId })}
          />
        </ContentSection>
      )}

      <OverviewFormControls
        searchControls={{ search, onSearchChange }}
        tab={tab}
        onNavigateToTab={navigateToTab}
        status={status}
        onStatusChange={setStatus}
        editingNow={editingNow}
        onEditingNowChange={setEditingNow}
        statusCounts={statusCounts}
        counts={counts}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        onCreateForm={openCreateFormPanel}
        binPath={`${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_BIN_SLUG}`}
        restoreMode={
          showRestoreMode
            ? {
                isActive: restoreSelection.isActive,
                selectedCount: restoreSelection.selectedItems.length,
                selectableCount: restoreSelection.selectableCount,
                isRunning: isRestoringMany,
                onEnter: restoreSelection.enter,
                onConfirm: handleRestoreSelected,
                onCancel: restoreSelection.exit,
              }
            : undefined
        }
      />

      <div className={styles.gridSection}>
        <FormsOverviewRenderer
          view={viewToggleControls.selected ?? "grid"}
          items={items}
          isLoading={isFetching}
          isFilterActive={isFilterActive}
          emptyDescription={FORMS_TAB_EMPTY_DESCRIPTION[tab]}
          onOpen={openItem}
          getActionsFor={getActionsFor}
          onSelectAction={selectAction}
          loadMore={fetchNextPage}
          hasMore={hasNextPage}
          isLoadingMore={isFetchingNextPage}
          selection={restoreGridSelection}
        />
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />

      <EditMyFormSidebarPanel
        open={isEditPanelOpen}
        onClose={closeEditPanel}
        item={editTarget}
      />
    </ScreenFrame>
  );
};

export default OverviewFormsPage;
