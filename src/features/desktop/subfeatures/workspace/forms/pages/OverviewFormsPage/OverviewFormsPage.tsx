import React from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import { RiFileList3Fill } from "react-icons/ri";
import { MdEditSquare } from "react-icons/md";
import { BsClipboard2CheckFill } from "react-icons/bs";
import { FaBoxArchive } from "react-icons/fa6";
import SecondaryGridStats from "@/shared/components/display/stats/SecondaryGridStats";
import SecondaryGridStatCard from "@/shared/components/display/stats/SecondaryGridStatCard";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import EditMyFormSidebarPanel from "@/features/form/components/EditMyFormSidebarPanel";
import styles from "./OverviewFormsPage.module.scss";
import { useOverviewFormBehavior } from "./hooks/useOverviewFormBehavior";
import { useOverviewFormControls } from "./hooks/useOverviewFormControls";
import { useOverviewFormActions } from "./hooks/useOverviewFormActions";
import { useGetRecentForms } from "@/features/form/services/useGetRecentForms.api";
import { useGetFormsStats } from "@/features/form/services/useGetFormsStats.api";
import { useCreateFormPanel } from "@/app/contexts/global/app/form/CreateFormPanelContext";
import FormsHeader from "./components/FormsHeader/FormsHeader";
import RecentFormsSlider from "./components/RecentFormsSlider";
import OverviewFormControls from "./components/OverviewFormControls";
import FormsOverviewRenderer from "./components/FormsOverviewRenderer";

const OverviewFormsPage: React.FC = () => {
  const {
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    typeFilter,
    sortOrder,
    scope,
  } = useOverviewFormControls();

  const {
    items,
    counts,
    isFetching,
    search,
    onSearchChange,
    removeItem,
    archiveItem,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useOverviewFormBehavior({ scope, sort: sortOrder });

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
  });

  const { open: openCreateFormPanel } = useCreateFormPanel();

  const recentFormsQuery = useGetRecentForms({ limit: 8 });
  const recentItems = recentFormsQuery.data ?? [];
  // "Editados recentemente" é uma seção opcional: some da página inteira
  // (sem título, sem empty state) quando não há nenhum form editado nas
  // últimas 48h em todo o app — não é "meus formulários", então uma lista
  // vazia é um estado normal, não um erro (RDN-3O).
  const showRecentSection = !recentFormsQuery.isLoading && recentItems.length > 0;

  // Stats do banner — forms do usuário autenticado (single próprios +
  // event dos eventos em que participa), independente da aba Todos/
  // Individuais/De Projeto selecionada. GET /forms/stats; antes, isso era
  // derivado (errado) dos itens da aba/página atual.
  const { data: stats } = useGetFormsStats();

  const typeCounts = {
    all: counts?.all ?? 0,
    single: counts?.individual ?? 0,
    event: counts?.project ?? 0,
  };

  const isFilterActive = typeFilter !== "all" || search.trim().length > 0;

  return (
    <ScreenFrame header={<FormsHeader />}>
      <SecondaryGridStats columns={4} gap={18} minCardWidth={220}>
        <SecondaryGridStatCard
          icon={BsClipboard2CheckFill}
          value={stats.publishedCount}
          title="Formulários publicados"
          variant={"hero"}
        />
        <SecondaryGridStatCard
          icon={MdEditSquare}
          value={stats.draftsCount}
          title="Rascunhos em edição"
        />
        <SecondaryGridStatCard
          icon={FaBoxArchive}
          value={stats.archivedCount}
          title="Formulários arquivados"
        />
        <SecondaryGridStatCard
          icon={RiFileList3Fill}
          value={stats.totalResponsesCount}
          title="Respostas recebidas"
        />
      </SecondaryGridStats>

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
        typeFilterControls={typeFilterControls}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        counts={typeCounts}
        onCreateForm={openCreateFormPanel}
      />

      <div className={styles.gridSection}>
        <FormsOverviewRenderer
          view={viewToggleControls.selected ?? "grid"}
          items={items}
          isLoading={isFetching}
          isFilterActive={isFilterActive}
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
