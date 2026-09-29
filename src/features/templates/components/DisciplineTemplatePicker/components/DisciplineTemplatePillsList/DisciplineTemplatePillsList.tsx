import React from "react";
import styles from "./DisciplineTemplatePillsList.module.scss";
import { DisciplineTemplatePillsListProps } from "./types";
import BasePillsList from "@/shared/components/display/list/BasePillsList";
import PillDisciplineTemplateCard from "@/features/disciplines/components/_cards/PillDisciplineTemplateCard";

const DisciplineTemplatePillsList: React.FC<DisciplineTemplatePillsListProps> = ({
  templates = [],
  selectionMode = false,
  selectedMap = {},
  disabledMap = {},
  onToggleSelect,
  initialLoading,
  reloadLoading,
  loadMore,
  hasMore,
  isLoadingMore,
  emptyComponent,
}) => {
  return (
    <BasePillsList
      items={templates}
      selectionMode={selectionMode}
      selectedIds={selectedMap}
      onToggleSelect={onToggleSelect}
      disabledIds={disabledMap}
      containerClassName={styles.listWrapper}
      initialLoading={initialLoading}
      reloadLoading={reloadLoading}
      loadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      paginatedSkeletonCount={3}
      emptyComponent={emptyComponent}
      renderPill={({ item, selected, disabled, toggleSelect }) => (
        <PillDisciplineTemplateCard
          key={item.id}
          id={item.id}
          name={item.name}
          description={item.description}
          avatarUrl={item.avatarUrl}
          selectionMode={selectionMode}
          selected={selected}
          disabled={disabled}
          ariaLabel={`${selected ? "Remover" : "Selecionar"} template ${item.name}`}
          onToggleSelect={toggleSelect}
        />
      )}
    />
  );
};

export default React.memo(DisciplineTemplatePillsList);
