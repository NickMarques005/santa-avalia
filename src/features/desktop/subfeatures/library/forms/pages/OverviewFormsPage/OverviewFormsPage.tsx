import React from "react";
import { Navigate } from "react-router-dom";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { FORMS_DEFAULT_TAB, FORMS_TAB_EMPTY_DESCRIPTION, FORMS_TAB_SLUG } from "@/features/form/constants/formOverview.constants";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditMyFormSidebarPanel from "@/features/form/components/EditMyFormSidebarPanel";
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
  } = useOverviewFormActions({
    onRemoveItem: removeItem,
    onArchiveItem: archiveItem,
    onRestoreItem: restoreItem,
  });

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
    return <Navigate to={`/${CompleteDesktopPaths.LIBRARY_FORMS}/${FORMS_TAB_SLUG[FORMS_DEFAULT_TAB]}`} replace />;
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
