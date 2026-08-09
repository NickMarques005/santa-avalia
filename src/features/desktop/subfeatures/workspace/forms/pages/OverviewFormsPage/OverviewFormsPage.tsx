import React, { useMemo } from "react";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import { RiFileList3Fill } from "react-icons/ri";
import { MdEditSquare } from "react-icons/md";
import { BsClipboard2CheckFill } from "react-icons/bs";
import { FaRegFolderOpen } from "react-icons/fa6";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX } from "react-icons/lu";
import SecondaryGridStats from "@/shared/components/display/stats/SecondaryGridStats";
import SecondaryGridStatCard from "@/shared/components/display/stats/SecondaryGridStatCard";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import styles from "./OverviewFormsPage.module.scss";
import { useOverviewFormBehavior } from "./hooks/useOverviewFormBehavior";
import { useOverviewFormControls } from "./hooks/useOverviewFormControls";
import { useOverviewFormActions } from "./hooks/useOverviewFormActions";
import FormsHeader from "./components/FormsHeader/FormsHeader";
import RecentFormsSlider from "./components/RecentFormsSlider";
import OverviewFormControls from "./components/OverviewFormControls";
import FormOverviewGridCard from "@/features/form/components/_cards/FormOverviewGridCard";

const OverviewFormsPage: React.FC = () => {
  const {
    items,
    isRefreshing,
    search,
    onSearchChange,
    removeItem,
    archiveItem,
  } = useOverviewFormBehavior();

  const {
    typeFilterControls,
    sorterControls,
    viewToggleControls,
    filteredItems,
    counts,
    isFilterActive,
  } = useOverviewFormControls(items, search);

  const { openItem, selectAction, getActionsFor } = useOverviewFormActions({
    onRemoveItem: removeItem,
    onArchiveItem: archiveItem,
  });

  const stats = useMemo(() => {
    const published = items.filter((item) => item.isPublished).length;
    const drafts = items.filter((item) => item.status === "draft").length;
    const projectForms = items.filter((item) => item.type === "event").length;
    const totalResponses = items.reduce(
      (sum, item) => sum + (item.responsesCount ?? 0),
      0,
    );
    return { published, drafts, projectForms, totalResponses };
  }, [items]);

  const recentItems = useMemo(
    () =>
      [...items]
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        )
        .slice(0, 8),
    [items],
  );

  return (
    <ScreenFrame header={<FormsHeader />}>
      <SecondaryGridStats columns={4} gap={18} minCardWidth={220}>
        <SecondaryGridStatCard
          icon={BsClipboard2CheckFill}
          value={stats.published}
          title="Formulários publicados"
          variant={"hero"}
        />
        <SecondaryGridStatCard
          icon={MdEditSquare}
          value={stats.drafts}
          title="Rascunhos em edição"
        />
        <SecondaryGridStatCard
          icon={FaRegFolderOpen}
          value={stats.projectForms}
          title="Formulários de projeto"
        />
        <SecondaryGridStatCard
          icon={RiFileList3Fill}
          value={stats.totalResponses}
          title="Respostas recebidas"
        />
      </SecondaryGridStats>

      <ContentSection title="Editados recentemente" className={styles.customSection}>
        <RecentFormsSlider
          items={recentItems}
          loading={isRefreshing}
          onOpen={openItem}
        />
      </ContentSection>

      <OverviewFormControls
        searchControls={{ search, onSearchChange }}
        typeFilterControls={typeFilterControls}
        sorterControls={sorterControls}
        viewToggleControls={viewToggleControls}
        counts={counts}
      />

      <div className={styles.gridSection}>
        <BaseGrid
          items={filteredItems}
          renderCard={(item) => (
            <FormOverviewGridCard
              item={item}
              onOpen={openItem}
              actions={getActionsFor(item)}
              onSelectAction={(value) => selectAction(value, item)}
            />
          )}
          isEmpty={filteredItems.length === 0}
          minCardWidth={280}
          maxColumns={4}
          gap={16}
          cardAspectRatio="auto"
          emptyComponent={
            <EmptyStateFallback
              icon={<LuClipboardX />}
              title="Nenhum formulário encontrado."
              description={
                isFilterActive
                  ? "Tente ajustar os filtros ou limpar a busca."
                  : "Você ainda não criou nenhum formulário."
              }
              size="small"
              variant="minimal"
            />
          }
        />
      </div>
    </ScreenFrame>
  );
};

export default OverviewFormsPage;
