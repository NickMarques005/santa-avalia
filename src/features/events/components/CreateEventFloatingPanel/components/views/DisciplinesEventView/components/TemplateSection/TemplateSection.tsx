import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./TemplateSection.module.scss";
import { TemplateSectionProps } from "./types";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import TemplatePillsList from "./components/TemplatePillsList";
import { useSelectTemplateDisciplineBehavior } from "../../hooks/useSelectTemplateDisciplinesBehavior";
import ActionBar from "@/shared/components/composition/action-bar/ActionBar";
import { LuPlus } from "react-icons/lu";

const TemplateSection: React.FC<TemplateSectionProps> = ({
  templates = [],
  existingNames = [],
  onAddTemplates,
  initialLoading,
  reloadLoading,
  paginatedLoading,
  loadMore,
  hasMore,
  isLoadingMore,
}) => {
  const {
    selectionMode,
    selectedIds,
    toggleSelect,
    selectedList,
    commitSelection,
    toggleSelectionMode,
    disabledMap,
  } = useSelectTemplateDisciplineBehavior({
    templates,
    existingNames,
    onAddTemplates,
  });

  return (
    <ContentSection
      title={"Templates de disciplinas"}
      description={
        "Selecione modelos prontos de disciplinas para acelerar a criação da sua estrutura."
      }
    >
      <ActionBar>
        <Button onClick={toggleSelectionMode} variant={"outline"}>
          {selectionMode ? "Cancelar seleção" : "Selecionar templates"}
        </Button>
      </ActionBar>

      <TemplatePillsList
        templates={templates}
        selectionMode={selectionMode}
        selectedMap={selectedIds}
        onToggleSelect={toggleSelect}
        disabledMap={disabledMap}
        initialLoading={initialLoading}
        reloadLoading={reloadLoading}
        paginatedLoading={paginatedLoading}
        loadMore={loadMore}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
      />

      <div className={styles.footer}>
        <Button
          leftIcon={LuPlus}
          onClick={commitSelection}
          disabled={selectedList.length === 0}
        >
          Adicionar
        </Button>
      </div>
    </ContentSection>
  );
};

export default TemplateSection;
